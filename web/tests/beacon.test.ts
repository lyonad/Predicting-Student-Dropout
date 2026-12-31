import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildRibbons,
  COHORT_COUNTS,
  COHORT_SHARE,
  computeFlowGeometry,
  gateVelocityFactor,
  hitTestCohort,
  refractionBlend,
  sampleLUT,
} from "@/components/hero/flow-engine";
import {
  CLASS_DISTRIBUTION,
  FEATURE_IMPORTANCES,
  HOLDOUT_PROBS,
  HOLDOUT_SPECIMENS,
  MASTER_METRICS,
  TIER_EMPIRICAL,
} from "@/data/extractedData";
import { FULL_REFERENCES } from "@/data/referencesData";
import {
  consumeQueuedBeaconAction,
  getSiteUrl,
  prettyFeature,
  queueBeaconAction,
} from "@/lib/beacon";

describe("BoostEd Data Integrity", () => {
  it("conserves exact 80/20 stratified cohort counts across full, train, and test splits", () => {
    assert.equal(CLASS_DISTRIBUTION.full.total, 4424);
    assert.equal(CLASS_DISTRIBUTION.train.total, 3539);
    assert.equal(CLASS_DISTRIBUTION.test.total, 885);
    assert.equal(
      CLASS_DISTRIBUTION.train.total + CLASS_DISTRIBUTION.test.total,
      CLASS_DISTRIBUTION.full.total,
    );

    for (const cls of ["Dropout", "Enrolled", "Graduate"] as const) {
      const full = CLASS_DISTRIBUTION.full.classes.find((c) => c.cls === cls)!;
      const tr = CLASS_DISTRIBUTION.train.classes.find((c) => c.cls === cls)!;
      const te = CLASS_DISTRIBUTION.test.classes.find((c) => c.cls === cls)!;
      assert.equal(tr.count + te.count, full.count, `Split mismatch for ${cls}`);
    }
  });

  it("reconciles empirical playbook tiers exactly to 885 holdout students and 284 dropouts", () => {
    const totalStudents = TIER_EMPIRICAL.reduce((acc, t) => acc + t.total, 0);
    const totalDropouts = TIER_EMPIRICAL.reduce((acc, t) => acc + t.dropout, 0);
    assert.equal(totalStudents, 885);
    assert.equal(totalDropouts, 284);
    for (const t of TIER_EMPIRICAL) {
      assert.equal(t.dropout + t.enrolled + t.graduate, t.total);
    }
  });

  it("validates 16 holdout dossiers (15 unique students) with bounded units and unit-sum posteriors", () => {
    assert.equal(HOLDOUT_SPECIMENS.length, 16);
    const uniqueIds = new Set(HOLDOUT_SPECIMENS.map((s) => s.id));
    assert.equal(uniqueIds.size, 15);
    for (const s of HOLDOUT_SPECIMENS) {
      assert.ok(s.profile.sem1Approved <= s.profile.sem1Enrolled);
      assert.ok(s.profile.sem2Approved <= s.profile.sem2Enrolled);
      assert.ok(s.profile.sem1Enrolled <= 12 && s.profile.sem2Enrolled <= 12);
      for (const m of ["CatBoost", "XGBoost", "LightGBM"] as const) {
        const probs: readonly number[] = s.probs[m];
        const sum = probs.reduce((a, b) => a + b, 0);
        assert.ok(Math.abs(sum - 1) < 0.02, `Posterior sum off for ${s.id} (${m}): ${sum}`);
      }
    }
  });

  it("verifies 41 predictive features (5 engineered), 885 holdout probabilities, and 40 references", () => {
    assert.equal(FEATURE_IMPORTANCES.length, 41);
    assert.equal(FEATURE_IMPORTANCES.filter((f) => f.isEngineered).length, 5);
    assert.equal(HOLDOUT_PROBS.length, 885);
    assert.equal(HOLDOUT_PROBS.filter((r) => r[0] === 0).length, 284);
    assert.equal(FULL_REFERENCES.length, 40);
    assert.equal(FULL_REFERENCES[0].tag, "[1]");
    assert.equal(FULL_REFERENCES[39].tag, "[40]");
    assert.ok(MASTER_METRICS.CatBoost.accuracy > 0.78);
    assert.ok(MASTER_METRICS.XGBoost.rocAuc > 0.89);
  });
});

describe("FlowCanvas Physics & Geometry Engine", () => {
  it("conserves entering cohort mass across all three outcome strata", () => {
    const shareSum = COHORT_SHARE[0] + COHORT_SHARE[1] + COHORT_SHARE[2];
    const countSum = COHORT_COUNTS[0] + COHORT_COUNTS[1] + COHORT_COUNTS[2];
    assert.ok(Math.abs(shareSum - 1) < 0.002);
    assert.equal(countSum, 4424);
  });

  it("switches compact layout cleanly at the 460px threshold and preserves x-ordering", () => {
    const mobile = computeFlowGeometry(358, 228);
    const desktop = computeFlowGeometry(640, 320);
    assert.equal(mobile.compact, true);
    assert.equal(desktop.compact, false);
    assert.ok(mobile.sx < mobile.fx && mobile.fx < mobile.tx && mobile.tx < mobile.w);
    assert.ok(desktop.sx < desktop.fx && desktop.fx < desktop.tx && desktop.tx < desktop.w);
  });

  it("accurately hit-tests every cohort centerline and returns null outside plot bounds", () => {
    const geo = computeFlowGeometry(640, 320);
    const ribbons = buildRibbons(geo);
    const pt = { x: 0, y: 0 };
    for (const c of [0, 1, 2] as const) {
      sampleLUT(ribbons[c].center, 0.82, pt);
      assert.equal(hitTestCohort(pt.x, pt.y, geo, ribbons, null), c);
    }
    assert.equal(hitTestCohort(-50, -50, geo, ribbons, null), null);
  });

  it("decelerates filaments through SEM 2 GATE and refracts ink monotonically", () => {
    const sGate = 0.45;
    assert.ok(gateVelocityFactor(sGate, sGate) < gateVelocityFactor(0.1, sGate));
    assert.ok(refractionBlend(0.1, sGate, 0) < refractionBlend(0.9, sGate, 0));
  });
});

describe("BoostEd Core Utilities", () => {
  it("resolves public site origin safely across env overrides and invalid inputs", () => {
    const prevSite = process.env.NEXT_PUBLIC_SITE_URL;
    const prevVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
    try {
      process.env.NEXT_PUBLIC_SITE_URL = "https://boosted.example.edu/monograph/";
      assert.equal(getSiteUrl(), "https://boosted.example.edu");

      process.env.NEXT_PUBLIC_SITE_URL = "not a valid url";
      process.env.VERCEL_PROJECT_PRODUCTION_URL = "boosted-prod.vercel.app";
      assert.equal(getSiteUrl(), "https://boosted-prod.vercel.app");

      delete process.env.NEXT_PUBLIC_SITE_URL;
      delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
      assert.equal(getSiteUrl(), "http://localhost:3000");
    } finally {
      if (prevSite === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
      else process.env.NEXT_PUBLIC_SITE_URL = prevSite;
      if (prevVercel === undefined) delete process.env.VERCEL_PROJECT_PRODUCTION_URL;
      else process.env.VERCEL_PROJECT_PRODUCTION_URL = prevVercel;
    }
  });

  it("formats feature labels consistently", () => {
    assert.equal(prettyFeature("overall_pass_rate"), "Overall pass rate");
    assert.equal(prettyFeature("Curricular units 2nd sem (approved)"), "Sem-2 units approved");
  });

  it("queues and consumes one-shot cross-route actions safely", () => {
    const store = new Map<string, string>();
    const prevWin = globalThis.window;
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {
        sessionStorage: {
          getItem: (k: string) => store.get(k) ?? null,
          setItem: (k: string, v: string) => store.set(k, v),
          removeItem: (k: string) => store.delete(k),
        },
      },
    });
    try {
      queueBeaconAction(
        { type: "select-student", id: "H-0587", category: "blindspot" },
        { message: "Jumped to Student H-0587" },
      );
      const first = consumeQueuedBeaconAction();
      assert.deepEqual(first?.action, {
        type: "select-student",
        id: "H-0587",
        category: "blindspot",
      });
      assert.equal(first?.toast?.message, "Jumped to Student H-0587");
      assert.equal(consumeQueuedBeaconAction(), null);
    } finally {
      Object.defineProperty(globalThis, "window", {
        configurable: true,
        value: prevWin,
      });
    }
  });
});

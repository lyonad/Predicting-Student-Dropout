import os
from pathlib import Path
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from PIL import Image
import numpy as np

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_OUT_PATH = PROJECT_ROOT / "outputs" / "figures" / "00_research_steps.png"


def build_flowchart_2_1(out_path=None):
    if out_path is None:
        out_path = DEFAULT_OUT_PATH
    else:
        out_path = Path(out_path)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    raw_path = out_path.parent / "00_research_steps_raw.png"

    fig_w, fig_h = 18.0, 9.0
    fig, ax = plt.subplots(figsize=(fig_w, fig_h), dpi=300)
    ax.set_xlim(0, 180)
    ax.set_ylim(0, 90)
    ax.set_aspect('equal')
    ax.axis('off')

    c_border = '#0f172a'
    c_box_bg = '#ffffff'
    c_text_main = '#0f172a'
    c_arrow = '#0f172a'

    box_w = 34.0
    box_h = 20.5
    y1 = 73.0
    y2 = 45.0
    y3 = 17.0

    def draw_ellipse(x, y, w, h, text, fs=19.0):
        e = patches.Ellipse((x, y), w, h, facecolor=c_box_bg, edgecolor=c_border, lw=1.8, zorder=4)
        ax.add_patch(e)
        ax.text(x, y, text, ha='center', va='center', fontsize=fs, fontweight='bold', color=c_text_main, zorder=5)

    def draw_rect(x, y, w, h, title_lines, fs_1=17.2, fs_2=16.0):
        r = patches.Rectangle((x - w/2, y - h/2), w, h, facecolor=c_box_bg, edgecolor=c_border, lw=1.8, joinstyle='miter', zorder=4)
        ax.add_patch(r)
        if len(title_lines) == 1:
            ax.text(x, y, title_lines[0], ha='center', va='center', fontsize=fs_1, fontweight='bold', color=c_text_main, zorder=5)
        elif len(title_lines) == 2:
            spacing = 3.5
            ax.text(x, y + spacing, title_lines[0], ha='center', va='center', fontsize=fs_1, fontweight='bold', color=c_text_main, zorder=5)
            ax.text(x, y - spacing, title_lines[1], ha='center', va='center', fontsize=fs_2, fontweight='bold', color=c_text_main, zorder=5)

    def draw_parallelogram(x, y, w, h, title_lines, slant=3.0, fs_1=17.2, fs_2=16.0):
        pts = [
            [x - w/2 + slant, y + h/2],
            [x + w/2 + slant, y + h/2],
            [x + w/2 - slant, y - h/2],
            [x - w/2 - slant, y - h/2]
        ]
        p = patches.Polygon(pts, closed=True, facecolor=c_box_bg, edgecolor=c_border, lw=1.8, joinstyle='miter', zorder=4)
        ax.add_patch(p)
        if len(title_lines) == 1:
            ax.text(x, y, title_lines[0], ha='center', va='center', fontsize=fs_1, fontweight='bold', color=c_text_main, zorder=5)
        elif len(title_lines) == 2:
            spacing = 3.5
            ax.text(x, y + spacing, title_lines[0], ha='center', va='center', fontsize=fs_1, fontweight='bold', color=c_text_main, zorder=5)
            ax.text(x, y - spacing, title_lines[1], ha='center', va='center', fontsize=fs_2, fontweight='bold', color=c_text_main, zorder=5)

    def draw_h_arrow(x_start, x_end, y):
        ax.annotate('', xy=(x_end, y), xytext=(x_start, y),
                    arrowprops=dict(arrowstyle='-|>', lw=1.8, color=c_arrow, shrinkA=0, shrinkB=0, mutation_scale=15), zorder=6)

    xs = [24.0, 68.0, 112.0, 156.0]

    # ROW 1 (L -> R): Start -> Load Dataset -> Data Preprocessing -> Feature Engineering
    draw_ellipse(xs[0], y1, 24.5, 17.0, 'Start', fs=19.0)
    draw_h_arrow(xs[0] + 12.25, xs[1] - box_w/2, y1)

    draw_parallelogram(xs[1], y1, box_w, box_h, ['Load Dataset'], fs_1=18.5)
    draw_h_arrow(xs[1] + box_w/2, xs[2] - box_w/2, y1)

    draw_rect(xs[2], y1, box_w, box_h, ['Data', 'Preprocessing'], fs_1=17.2, fs_2=17.2)
    draw_h_arrow(xs[2] + box_w/2, xs[3] - box_w/2, y1)

    draw_rect(xs[3], y1, box_w, box_h, ['Feature', 'Engineering'], fs_1=17.2, fs_2=17.2)

    # S-Curve from Row 1 Right -> Row 2 Right
    x_turn_r = xs[3] + box_w/2 + 4.8
    ax.plot([xs[3] + box_w/2, x_turn_r], [y1, y1], color=c_arrow, lw=1.8, zorder=6)
    ax.plot([x_turn_r, x_turn_r], [y1, y2], color=c_arrow, lw=1.8, zorder=6)
    ax.annotate('', xy=(xs[3] + box_w/2, y2), xytext=(x_turn_r, y2),
                arrowprops=dict(arrowstyle='-|>', lw=1.8, color=c_arrow, shrinkA=0, shrinkB=0, mutation_scale=15), zorder=6)

    # ROW 2 (R -> L): Data Splitting -> Bayesian Tuning -> Model Training -> Cross-Validation
    draw_rect(xs[3], y2, box_w, box_h, ['Data Splitting', '(Stratified 80/20)'], fs_1=17.2, fs_2=15.8)
    draw_h_arrow(xs[3] - box_w/2, xs[2] + box_w/2, y2)

    draw_rect(xs[2], y2, box_w, box_h, ['Bayesian Tuning', '(Optuna TPE)'], fs_1=17.2, fs_2=15.8)
    draw_h_arrow(xs[2] - box_w/2, xs[1] + box_w/2, y2)

    draw_rect(xs[1], y2, box_w, box_h, ['Model Training', '(XGB, LGB, CB)'], fs_1=17.2, fs_2=15.8)
    draw_h_arrow(xs[1] - box_w/2, xs[0] + box_w/2, y2)

    draw_rect(xs[0], y2, box_w, box_h, ['5-Fold Stratified', 'Cross-Validation'], fs_1=17.0, fs_2=17.0)

    # S-Curve from Row 2 Left -> Row 3 Left
    x_turn_l = xs[0] - box_w/2 - 4.8
    ax.plot([xs[0] - box_w/2, x_turn_l], [y2, y2], color=c_arrow, lw=1.8, zorder=6)
    ax.plot([x_turn_l, x_turn_l], [y2, y3], color=c_arrow, lw=1.8, zorder=6)
    ax.annotate('', xy=(xs[0] - box_w/2, y3), xytext=(x_turn_l, y3),
                arrowprops=dict(arrowstyle='-|>', lw=1.8, color=c_arrow, shrinkA=0, shrinkB=0, mutation_scale=15), zorder=6)

    # ROW 3 (L -> R): Model Evaluation -> Latency Profiling -> Explainability & EWS -> End
    draw_rect(xs[0], y3, box_w, box_h, ['Model Evaluation', '(Holdout Test)'], fs_1=17.2, fs_2=15.8)
    draw_h_arrow(xs[0] + box_w/2, xs[1] - box_w/2, y3)

    draw_rect(xs[1], y3, box_w, box_h, ['Inference Latency', 'Profiling (CPU/GPU)'], fs_1=17.0, fs_2=15.8)
    draw_h_arrow(xs[1] + box_w/2, xs[2] - box_w/2, y3)

    draw_parallelogram(xs[2], y3, box_w, box_h, ['Explainability', '& EWS Module'], fs_1=17.0, fs_2=17.0)
    draw_h_arrow(xs[2] + box_w/2, xs[3] - 12.25, y3)

    draw_ellipse(xs[3], y3, 24.5, 17.0, 'End', fs=19.0)

    try:
        plt.savefig(raw_path, dpi=300, bbox_inches='tight', pad_inches=0.1)
        plt.close()

        im = Image.open(raw_path).convert('RGB')
        arr = np.array(im)
        non_white = np.where(np.any(arr < 250, axis=2))
        pad = 40
        min_y = max(0, non_white[0].min() - pad)
        max_y = min(im.size[1], non_white[0].max() + pad)
        min_x = max(0, non_white[1].min() - pad)
        max_x = min(im.size[0], non_white[1].max() + pad)
        cropped = im.crop((min_x, min_y, max_x, max_y))

        cw, ch = cropped.size
        target_ratio = 2.0 / 1.0
        current_ratio = cw / ch

        if current_ratio > target_ratio:
            new_w = cw
            new_h = int(round(cw / target_ratio))
        else:
            new_h = ch
            new_w = int(round(ch * target_ratio))

        final_im = Image.new('RGB', (new_w, new_h), (255, 255, 255))
        offset_x = (new_w - cw) // 2
        offset_y = (new_h - ch) // 2
        final_im.paste(cropped, (offset_x, offset_y))
        final_im.save(out_path, quality=100)
        print(f"Generated {out_path}: {final_im.size}, ratio: {final_im.size[0]/final_im.size[1]:.4f}")
    finally:
        # Clean up temporary raw image file so no temp clutter is left
        if raw_path.exists():
            try:
                raw_path.unlink()
            except OSError:
                pass


if __name__ == '__main__':
    build_flowchart_2_1()

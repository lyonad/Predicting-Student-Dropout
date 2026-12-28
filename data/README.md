# Predicting Student Dropout and Academic Success

**Donated:** December 12, 2021  
**Dataset File:** `data.csv` (520.7 KB)  
**Dataset Link:** [UCI Machine Learning Repository - Predict Students' Dropout and Academic Success](https://archive.ics.uci.edu/dataset/697/predict+students+dropout+and+academic+success)

---

## 📌 Overview

This dataset was created from a higher education institution (acquired from several disjoint databases) related to students enrolled in various undergraduate degrees, including agronomy, design, education, nursing, journalism, management, social service, and technology courses.

The dataset includes information known at the time of student enrollment (academic path, demographics, and socio-economic factors) alongside academic performance metrics evaluated at the end of the first and second semesters.

### Key Objectives & Task
* **Purpose:** To build classification models that predict student dropout and academic success. This enables early identification of at-risk students so that institutional support strategies can be put into place.
* **Problem Formulation:** A **three-category classification task** (`Dropout`, `Enrolled`, `Graduate`) evaluated at the end of the normal course duration.
* **Class Imbalance:** There is a strong imbalance towards one of the target classes.

---

## 📊 Dataset Metadata

| Attribute | Details |
| :--- | :--- |
| **Dataset Structure** | Tabular |
| **Subject Area** | Social Science |
| **Associated Tasks** | Classification |
| **Feature Types** | Real, Categorical, Integer |
| **Number of Instances** | 4,424 |
| **Number of Features** | 36 |
| **Has Missing Values?** | No |
| **Target Entity** | Each instance represents **one student** |

---

## ⚙️ Usage & Data Processing Details

* **Data Preprocessing:** Rigorous data cleaning was performed to remove anomalies, handle unexplainable outliers, and eliminate missing values.
* **Recommended Data Split:** An **80% training / 20% test** split was used in the original research project.
* **Funding & Support:** Supported by the **SATDAP program** - *Capacitação da Administração Pública* under grant `POCI-05-5762-FSE-000191`, Portugal.

---

## 📑 Introductory Paper & Citation

If you use this dataset in your research, please cite the following publication:

> **Early prediction of student's performance in higher education: a case study**  
> *Mónica V. Martins, Daniel Tolledo, Jorge Machado, Luís M. T. Baptista, and Valentim Realinho (2021)*  
> Published in: *Trends and Applications in Information Systems and Technologies*.

### Recommended citation

M. V. Martins, D. Tolledo, J. Machado, L. M. T. Baptista, and V. Realinho. "Early prediction of student’s performance in higher education: a case study." *Trends and Applications in Information Systems and Technologies*, vol. 1, *Advances in Intelligent Systems and Computing*, Springer, 2021. DOI: 10.1007/978-3-030-72657-7_16

### Dataset DOI

- DOI: `10.24432/C5MC89`

### Keywords

- Academic performance
- Imbalanced classes
- Multi-class classification
- Higher education
- Student dropout
- Academic success

### Creators

- Valentim Realinho | Instituto Politécnico de Portalegre
- Mónica Vieira Martins | Instituto Politécnico de Portalegre
- Jorge Machado | Instituto Politécnico de Portalegre
- Luís M. T. Baptista | Instituto Politécnico de Portalegre

### License

This dataset is distributed under the [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/) license.

### Loading the dataset with Python

```python
from ucimlrepo import fetch_ucirepo

# Fetch dataset
predict_students_dropout_and_academic_success = fetch_ucirepo(id=697)

# Data as pandas DataFrames
X = predict_students_dropout_and_academic_success.data.features
y = predict_students_dropout_and_academic_success.data.targets

# Metadata
print(predict_students_dropout_and_academic_success.metadata)

# Variable information
print(predict_students_dropout_and_academic_success.variables)
```

---

## 📋 Variables Reference Table

Below is the complete dictionary of all 36 features and target variable available in `data.csv`:

| Variable Name | Role | Type | Category | Description / Coding Values | Missing Values |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **Marital Status** | Feature | Integer | Demographic | `1` Single, `2` Married, `3` Widower, `4` Divorced, `5` Facto union, `6` Legally separated | No |
| **Application mode** | Feature | Integer | Academic Path | `1` 1st phase - general contingent<br>`2` Ordinance No. 612/93<br>`5` 1st phase - special contingent (Azores)<br>`7` Holders of other higher courses<br>`10` Ordinance No. 854-B/99<br>`15` International student (bachelor)<br>`16` 1st phase - special contingent (Madeira)<br>`17` 2nd phase - general contingent<br>`18` 3rd phase - general contingent<br>`26` Ordinance No. 533-A/99, item b2) (Different Plan)<br>`27` Ordinance No. 533-A/99, item b3 (Other Institution)<br>`39` Over 23 years old<br>`42` Transfer<br>`43` Change of course<br>`44` Technological specialization diploma holders<br>`51` Change of institution/course<br>`53` Short cycle diploma holders<br>`57` Change of institution/course (International) | No |
| **Application order** | Feature | Integer | Academic Path | Preference order applied (between `0` - first choice and `9` - last choice) | No |
| **Course** | Feature | Integer | Academic Path | `33` Biofuel Production Technologies<br>`171` Animation and Multimedia Design<br>`8014` Social Service (evening)<br>`9003` Agronomy<br>`9070` Communication Design<br>`9085` Veterinary Nursing<br>`9119` Informatics Engineering<br>`9130` Equinculture<br>`9147` Management<br>`9238` Social Service<br>`9254` Tourism<br>`9500` Nursing<br>`9556` Oral Hygiene<br>`9670` Advertising and Marketing Management<br>`9773` Journalism and Communication<br>`9853` Basic Education<br>`9991` Management (evening) | No |
| **Daytime/evening attendance** | Feature | Integer | Academic Path | `1` Daytime, `0` Evening | No |
| **Previous qualification** | Feature | Integer | Education Level | `1` Secondary education<br>`2` Higher education - bachelor's degree<br>`3` Higher education - degree<br>`4` Higher education - master's<br>`5` Higher education - doctorate<br>`6` Frequency of higher education<br>`9` 12th year of schooling - not completed<br>`10` 11th year of schooling - not completed<br>`12` Other - 11th year of schooling<br>`14` 10th year of schooling<br>`15` 10th year of schooling - not completed<br>`19` Basic education 3rd cycle (9th/10th/11th year) or equiv.<br>`38` Basic education 2nd cycle (6th/7th/8th year) or equiv.<br>`39` Technological specialization course<br>`40` Higher education - degree (1st cycle)<br>`42` Professional higher technical course<br>`43` Higher education - master (2nd cycle) | No |
| **Previous qualification (grade)** | Feature | Continuous | Academic Path | Grade of previous qualification (between `0` and `200`) | No |
| **Nacionality** | Feature | Integer | Demographic | `1` Portuguese, `2` German, `6` Spanish, `11` Italian, `13` Dutch, `14` English, `17` Lithuanian, `21` Angolan, `22` Cape Verdean, `24` Guinean, `25` Mozambican, `26` Santomean, `32` Turkish, `41` Brazilian, `62` Romanian, `100` Moldova, `101` Mexican, `103` Ukrainian, `105` Russian, `108` Cuban, `109` Colombian | No |
| **Mother's qualification** | Feature | Integer | Socio-Economic | `1` Secondary Education - 12th Year or Eq.<br>`2` Higher Education - Bachelor's Degree<br>`3` Higher Education - Degree<br>`4` Higher Education - Master's<br>`5` Higher Education - Doctorate<br>`6` Frequency of Higher Education<br>`9` 12th Year - Not Completed<br>`10` 11th Year - Not Completed<br>`11` 7th Year (Old)<br>`12` Other - 11th Year<br>`14` 10th Year<br>`18` General commerce course<br>`19` Basic Education 3rd Cycle (9th/10th/11th Year) or Equiv.<br>`22` Technical-professional course<br>`26` 7th year of schooling<br>`27` 2nd cycle of general high school course<br>`29` 9th Year - Not Completed<br>`30` 8th year of schooling<br>`34` Unknown<br>`35` Can't read or write<br>`36` Can read without 4th year of schooling<br>`37` Basic education 1st cycle (4th/5th year) or equiv.<br>`38` Basic Education 2nd Cycle (6th/7th/8th Year) or Equiv.<br>`39` Technological specialization course<br>`40` Higher education - degree (1st cycle)<br>`41` Specialized higher studies course<br>`42` Professional higher technical course<br>`43` Higher Education - Master (2nd cycle)<br>`44` Higher Education - Doctorate (3rd cycle) | No |
| **Father's qualification** | Feature | Integer | Socio-Economic | `1` Secondary Education - 12th Year or Eq.<br>`2` Higher Education - Bachelor's Degree<br>`3` Higher Education - Degree<br>`4` Higher Education - Master's<br>`5` Higher Education - Doctorate<br>`6` Frequency of Higher Education<br>`9` 12th Year - Not Completed<br>`10` 11th Year - Not Completed<br>`11` 7th Year (Old)<br>`12` Other - 11th Year<br>`13` 2nd year complementary high school course<br>`14` 10th Year<br>`18` General commerce course<br>`19` Basic Education 3rd Cycle (9th/10th/11th Year) or Equiv.<br>`20` Complementary High School Course<br>`22` Technical-professional course<br>`25` Complementary High School Course - not concluded<br>`26` 7th year of schooling<br>`27` 2nd cycle of general high school course<br>`29` 9th Year - Not Completed<br>`30` 8th year of schooling<br>`31` General Course of Administration and Commerce<br>`33` Supplementary Accounting and Administration<br>`34` Unknown<br>`35` Can't read or write<br>`36` Can read without 4th year of schooling<br>`37` Basic education 1st cycle (4th/5th year) or equiv.<br>`38` Basic Education 2nd Cycle (6th/7th/8th Year) or Equiv.<br>`39` Technological specialization course<br>`40` Higher education - degree (1st cycle)<br>`41` Specialized higher studies course<br>`42` Professional higher technical course<br>`43` Higher Education - Master (2nd cycle)<br>`44` Higher Education - Doctorate (3rd cycle) | No |
| **Mother's occupation** | Feature | Integer | Socio-Economic | `0` Student<br>`1` Representatives of Legislative/Executive, Directors<br>`2` Specialists in Intellectual/Scientific Activities<br>`3` Intermediate Level Technicians<br>`4` Administrative staff<br>`5` Personal Services, Security, Sellers<br>`6` Farmers & Skilled Agricultural/Fisheries Workers<br>`7` Skilled Workers in Industry, Construction, Craftsmen<br>`8` Machine Operators & Assembly Workers<br>`9` Unskilled Workers<br>`10` Armed Forces Professions<br>`90` Other Situation<br>`99` (blank)<br>`122` Health professionals<br>`123` Teachers<br>`125` ICT Specialists<br>`131` Intermediate science & engineering technicians<br>`132` Intermediate health technicians<br>`134` Intermediate legal, social, cultural technicians<br>`141` Office workers, secretaries, data operators<br>`143` Data, accounting, financial, registry operators<br>`144` Other administrative support staff<br>`151` Personal service workers<br>`152` Sellers<br>`153` Personal care workers<br>`171` Skilled construction workers<br>`173` Skilled workers in precision, printing, craft<br>`175` Workers in food processing, wood, clothing<br>`191` Cleaning workers<br>`192` Unskilled agricultural/fisheries workers<br>`193` Unskilled workers in industry, construction, transport<br>`194` Meal preparation assistants | No |
| **Father's occupation** | Feature | Integer | Socio-Economic | `0` Student<br>`1` Representatives of Legislative/Executive, Directors<br>`2` Specialists in Intellectual/Scientific Activities<br>`3` Intermediate Level Technicians<br>`4` Administrative staff<br>`5` Personal Services, Security, Sellers<br>`6` Farmers & Skilled Agricultural/Fisheries Workers<br>`7` Skilled Workers in Industry, Construction, Craftsmen<br>`8` Machine Operators & Assembly Workers<br>`9` Unskilled Workers<br>`10` Armed Forces Professions<br>`90` Other Situation<br>`99` (blank)<br>`101` Armed Forces Officers<br>`102` Armed Forces Sergeants<br>`103` Other Armed Forces personnel<br>`112` Directors of administrative/commercial services<br>`114` Hotel, catering, trade directors<br>`121` Physical sciences, math, engineering specialists<br>`122` Health professionals<br>`123` Teachers<br>`124` Finance, accounting, PR specialists<br>`131` Intermediate science & engineering technicians<br>`132` Intermediate health technicians<br>`134` Intermediate legal, social, cultural technicians<br>`135` ICT technicians<br>`141` Office workers, secretaries, data operators<br>`143` Data, accounting, financial, registry operators<br>`144` Other administrative support staff<br>`151` Personal service workers<br>`152` Sellers<br>`153` Personal care workers<br>`154` Protection and security personnel<br>`161` Market-oriented farmers & agricultural workers<br>`163` Subsistence farmers, fishermen, hunters<br>`171` Skilled construction workers<br>`172` Skilled metalworking/metallurgy workers<br>`174` Skilled electricity/electronics workers<br>`175` Workers in food processing, wood, clothing<br>`181` Fixed plant and machine operators<br>`182` Assembly workers<br>`183` Vehicle drivers & mobile equipment operators<br>`192` Unskilled agricultural/fisheries workers<br>`193` Unskilled workers in industry, construction, transport<br>`194` Meal preparation assistants<br>`195` Street vendors & street service providers | No |
| **Admission grade** | Feature | Continuous | Academic Path | Admission grade (between `0` and `200`) | No |
| **Displaced** | Feature | Integer | Demographic | `1` Yes, `0` No | No |
| **Educational special needs** | Feature | Integer | Demographic | `1` Yes, `0` No | No |
| **Debtor** | Feature | Integer | Socio-Economic | `1` Yes, `0` No | No |
| **Tuition fees up to date** | Feature | Integer | Socio-Economic | `1` Yes, `0` No | No |
| **Gender** | Feature | Integer | Demographic | `1` Male, `0` Female | No |
| **Scholarship holder** | Feature | Integer | Socio-Economic | `1` Yes, `0` No | No |
| **Age at enrollment** | Feature | Integer | Demographic | Age of student at enrollment (Years) | No |
| **International** | Feature | Integer | Demographic | `1` Yes, `0` No | No |
| **Curricular units 1st sem (credited)** | Feature | Integer | Academic Performance | Number of credited units in 1st semester | No |
| **Curricular units 1st sem (enrolled)** | Feature | Integer | Academic Performance | Number of enrolled units in 1st semester | No |
| **Curricular units 1st sem (evaluations)** | Feature | Integer | Academic Performance | Number of evaluations in 1st semester | No |
| **Curricular units 1st sem (approved)** | Feature | Integer | Academic Performance | Number of approved units in 1st semester | No |
| **Curricular units 1st sem (grade)** | Feature | Continuous | Academic Performance | Grade average in 1st semester (between `0` and `20`) | No |
| **Curricular units 1st sem (without evaluations)** | Feature | Integer | Academic Performance | Number of units without evaluations in 1st semester | No |
| **Curricular units 2nd sem (credited)** | Feature | Integer | Academic Performance | Number of credited units in 2nd semester | No |
| **Curricular units 2nd sem (enrolled)** | Feature | Integer | Academic Performance | Number of enrolled units in 2nd semester | No |
| **Curricular units 2nd sem (evaluations)** | Feature | Integer | Academic Performance | Number of evaluations in 2nd semester | No |
| **Curricular units 2nd sem (approved)** | Feature | Integer | Academic Performance | Number of approved units in 2nd semester | No |
| **Curricular units 2nd sem (grade)** | Feature | Continuous | Academic Performance | Grade average in 2nd semester (between `0` and `20`) | No |
| **Curricular units 2nd sem (without evaluations)** | Feature | Integer | Academic Performance | Number of units without evaluations in 2nd semester | No |
| **Unemployment rate** | Feature | Continuous | Macroeconomic | Unemployment rate (%) | No |
| **Inflation rate** | Feature | Continuous | Macroeconomic | Inflation rate (%) | No |
| **GDP** | Feature | Continuous | Macroeconomic | Gross Domestic Product (GDP) | No |
| **Target** | Target | Categorical | Target Class | Three-category classification task: `Dropout`, `Enrolled`, `Graduate` | No |
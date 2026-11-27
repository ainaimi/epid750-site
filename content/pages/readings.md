# Reading List — EPID 785R

> **Final exam study guide.** [Download the study guide (PDF)](/assignments/final_exam_study_guide.pdf). It lists each final exam topic from the syllabus, what you are expected to know about it, and where that material lives in the notes, labs, assignments, and pop quizzes. The exam is Monday, December 14, 9:00 AM to 12:00 PM, in the R. Randall Rollins Building, room R344.

Note that these readings are recommended but not required. However, they were carefully selected 
to be of the most benefit to you as you navigate the concepts in this course. The intention is that
they will continue to serve you as you build your knowledge of these topics. 

Importantly, do not use these as a replacement for the course notes. You are primarily responsible for the material covered in the weekly course notes.

You are encouraged to read this material, and bring any questions about it to the lab, lectures, or slack channel. 

Additional readings will be posted as the course progresses.

## Week 0: Math Foundations

Deisenroth MP, Faisal AA, Ong CS (2020) Mathematics for Machine Learning. Cambridge University Press. https://mml-book.com

## Week 1: Randomized Controlled Trials & Emulation

Greenland S and Robins JM. Identifiability, Exchangeability, and Epidemiologic Confounding. *International Journal of Epidemiology* 1986;15:412-18 [[DOI](https://doi.org/10.1093/ije/15.3.413)]

Hernán MA, et al. Observational studies analyzed like randomized experiments: an application to postmenopausal hormone therapy and coronary heart disease. *Epidemiology* 2008;19(6):766-79 [[DOI](https://doi.org/10.1097/EDE.0b013e3181875e61)]

Hernán MA and Robins JM. Using Big Data to Emulate a Target Trial When a Randomized Trial Is Not Available. *American Journal of Epidemiology* 2016;183(8):758-764. [[DOI](https://doi.org/10.1093/aje/kwv254)]

Cashin AG, et al. Transparent Reporting of Observational Studies Emulating a Target Trial—The TARGET Statement. *JAMA* 2025;334(12):1084-1093 [[DOI](https://doi.org/10.1001/jama.2025.13350)]

## Week 2: Data Collection

Young JG, Stensrud MJ, Tchetgen Tchetgen EJ, Hernán MA. A Causal Framework for Classical Statistical Estimands in Failure-Time Settings with Competing Events. *Statistics in Medicine.* 2020;8:1199--1236. [[DOI](https://doi.org/10.1002/sim.8471)]

Rudolph JE, Lesko CR, Naimi AI. Causal Inference in the Face of Competing Events. *Current Epidemiology Reports* 2020;7(3):125--131. [[DOI](https://doi.org/10.1007/s40471-020-00240-7)]

Lau B, et al. Competing risk regression models for epidemiologic data. *American Journal of Epidemiology* 2009;170(2):244–256. [[DOI](https://doi.org/10.1093/aje/kwp107)]

## Week 3: Outcome Dependent Sampling

O'Brien KM et al. The Case for Case-Cohort: An Applied Epidemiologist's Guide to Reframing Case-Cohort Studies to Improve Usability and Flexibility. *Epidemiology* 2022;33(3):354-361. [[DOI](https://doi.org/10.1097/EDE.0000000000001469)]

Zhou H et al. Outcome-Dependent Sampling: An Efficient Sampling and Inference Procedure for Studies with a Continuous Outcome. *Epidemiology* 2007;18(4):461-8. [[DOI](https://doi.org/10.1097/EDE.0b013e31806462d3)]

Lash TL and Rothman KJ. Case-Control Studies. In: Modern Epidemiology, 4th Ed. Chapter 8, pages 161-84. Eds. Lash TL, VanderWeele TJ, Haneuse S, Rothman KJ. 2021. Wolters Kluwer.

## Week 4: Regression as a Toolkit: The Descriptive-Predictive-Causal Framework

Carlin JB and Moreno-Betancur M. On the Uses and Abuses of Regression Models: A Call for Reform of Statistical Practice and Teaching. *Statistics in Medicine* 2025;44(13-14):e10244 [[DOI](https://doi.org/10.1002/sim.10244)] — the PDF also contains the published commentaries and the authors' rejoinder; read at least Vansteelandt S and Steen J. Discussion of "On the Uses and Abuses of Regression Models." *Statistics in Medicine* 2025;44:e10312 (pp. 17–21 of the file), which Lab 3 draws on.

Lesko CR, Fox MP, and Edwards JK. A Framework for Descriptive Epidemiology. *American Journal of Epidemiology* 2022;191(12):2063--2070 [[DOI](https://doi.org/10.1093/aje/kwac115)] — the framework Lab 3's descriptive step follows.

Greenland S. Some Ways to Make Regression Modeling More Helpful Than Misleading. *Statistics in Medicine* 2025;44(13-14):e10313 [[DOI](https://doi.org/10.1002/sim.10313)]

## Week 5: The Anatomy of a Regression Model

Clark M and Berry S. Models Demystified: A Practical Guide from Linear Regression to Deep Learning. Chapters 2, 3, and 4: https://m-clark.github.io/book-of-models/ 

## Week 6: Generalized Linear Models

Clark M and Berry S. Models Demystified: A Practical Guide from Linear Regression to Deep Learning. Chapter 8: https://m-clark.github.io/book-of-models/generalized_linear_models.html

## Week 7: Variance Estimation

Mansournia MA et al. Reflection on modern methods: demystifying robust standard errors for epidemiologists. *International Journal of Epidemiology* 2021;50(1):346-351 [[DOI](https://doi.org/10.1093/ije/dyaa260)]

## Week 8: Conditional vs. Marginal Adjustment

Naimi AI and Whitcomb BW. Estimating Risk Ratios and Risk Differences Using Regression. *Am J Epidemiol* 2020;189(6):508-510 [[DOI](https://doi.org/10.1093/aje/kwaa044)]

Daniel R et al. Making apples from oranges: Comparing noncollapsible effect estimators and their standard errors after adjustment for different covariate sets. *Biometrical J*. 2021;63:528-57. [[DOI](https://doi.org/10.1002/bimj.201900297)]

## Week 9: Flexible Regression

TBD

## Week 10: Penalized Regression and Model Evaluation

Greenland S. Invited Commentary: Variable Selection versus Shrinkage in the Control of Multiple Confounders. *American Journal of Epidemiology* 2008;167(5):523-529 [[DOI](https://doi.org/10.1093/aje/kwm355)] — the argument of section 5 of the notes: shrink confounder coefficients if you must, do not select them, and leave the exposure coefficient alone.

Mansournia MA, Geroldinger A, Greenland S, Heinze G. Separation in Logistic Regression: Causes, Consequences, and Control. *American Journal of Epidemiology* 2018;187(4):864-870 [[DOI](https://doi.org/10.1093/aje/kwx299)] — separation and Firth's correction, the material of section 2 of the notes.

Clark M and Berry S. Models Demystified: A Practical Guide from Linear Regression to Deep Learning. Section 6.8, Penalized Objectives: https://m-clark.github.io/book-of-models/estimation.html#sec-estim-penalty — the ridge penalty written into the fitting criterion and handed to `optim()`.

Hastie T, Qian J, Tay K. An Introduction to glmnet. Vignette for the glmnet R package: https://glmnet.stanford.edu/articles/glmnet.html — the practical companion to sections 3 and 4 of the notes: the `alpha` and `lambda` arguments, `cv.glmnet()`, `lambda.min` and `lambda.1se`, and coefficient path plots.

## Week 11: Regression for Outcome-Dependent Sampling

TBD

## Week 12: Survival Analysis: Concepts

Hernán MA. The Hazards of Hazard Ratios. Epidemiology 2010;21(1):13–15. [[DOI](https://doi.org/10.1097/EDE.0b013e3181c1ea43)]

## Week 13: Survival Analysis: Parametric and Semiparametric Models

Stensrud MJ and Hernán MA. Why Test for Proportional Hazards? *JAMA* 2020;323(14):1401–1402 [[DOI](https://doi.org/10.1001/jama.2020.1267)]

## Week 14: Review








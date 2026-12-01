// src/app/lectures/page.tsx
import React from "react";
import { BookOpenIcon } from "@heroicons/react/24/outline";
import { asset } from "@/site.config";

type Lecture = {
  topic: string;
  description: string;
  notes?: string;
};

export default function LecturesPage() {
  const lectures: Lecture[] = [
    {
      topic: "Week 0: Math Foundations",
      description:
        "A self-paced refresher on the mathematical tools the course leans on: notation, functions and logarithms, calculus, and working with expectations. Opens as a web page.",
      notes: asset("/notes/week0_math_foundations.html"),
    },
    {
      topic: "Week 1: Randomized Controlled Trials & Emulation",
      description:
        "Why trials anchor causal questions: eligibility, time zero, assignment, adherence, and emulating a target trial with observational data.",
      notes: asset("/notes/week1_trials_emulation.pdf"),
    },
    {
      topic: "Week 2: Data Collection",
      description:
        "From estimands to data requirements: censoring, truncation, competing events, and pairing estimands with estimators.",
      notes: asset("/notes/week2_data_collection.pdf"),
    },
    {
      topic: "Week 3: Outcome-Dependent Sampling",
      description:
        "Case-control and case-cohort designs, control-sampling schemes, and what outcome-dependent sampling buys and costs.",
      notes: asset("/notes/week3_outcome_sampling.pdf"),
    },
    {
      topic: "Week 4: Regression as a Toolkit",
      description:
        "One machine, three uses: descriptive, predictive, and causal questions; least squares and maximum likelihood under the hood; and the three roadmaps.",
      notes: asset("/notes/week4_regression_toolkit.pdf"),
    },
    {
      topic: "Week 5: The Anatomy of a Regression Model",
      description:
        "The slots of a regression model and the choices they encode: left and right hand sides, target versus nuisance functions, links, distributions, offsets, and the parametric to nonparametric spectrum.",
      notes: asset("/notes/week5_regression_anatomy.pdf"),
    },
    {
      topic: "Week 6: Generalized Linear Models",
      description:
        "One loop, two functions: every GLM as iteratively reweighted least squares with a variance function and a link plugged in; the exponential family and canonical links; a menu of families fit to simulated and NHEFS data; and why the family is a choice about the variance, not the coefficient.",
      notes: asset("/notes/week6_glms.pdf"),
    },
    {
      topic: "Week 7: Variance Estimation",
      description:
        "Where standard errors come from: sampling variability through the superpopulation lens; the model-based variance built from residuals and the design matrix; sandwich estimators for non-constant variance and clustered data (HC0 to HC3, cluster-robust, and the link to GEE); and normal, percentile, and BCa bootstrap intervals, each computed by hand and checked against the packaged versions.",
      notes: asset("/notes/week7_variance.pdf"),
    },
    {
      topic: "Week 8: Conditional vs. Marginal Adjustment",
      description:
        "What the exposure coefficient actually returns: collapsibility and the characteristic collapsibility function, with Jensen's inequality explaining why the odds ratio is noncollapsible while risk differences and ratios are not; conditionally adjusted estimates read from a model versus marginally adjusted estimates obtained by standardizing its predictions (the g formula) or by inverse probability weighting; interactions, the stratified outcome model, and bootstrap intervals for all of it on the NHEFS data.",
      notes: asset("/notes/week8_conditional_marginal.pdf"),
    },
    {
      topic: "Week 9: Flexible Regression",
      description:
        "What a wrong functional form costs, twice over: residual confounding in the exposure coefficient that no sample size removes, and a dose-response curve that is not there; splines as basis expansions, from piecewise linear fits and a restricted quadratic spline built by hand to natural, B-, and restricted cubic splines in R; choosing the degrees of freedom by cross-validation, the discrete super learner, and the super learner, and why a fit the data chose has no standard error; and partially linear models estimated by cross-fitted residual-on-residual regression, which gets the standard error back.",
      notes: asset("/notes/week9_flexible_regression.pdf"),
    },
    {
      topic: "Week 10: Penalized Regression",
      description:
        "A penalty as information added to the data, saying that nothing extreme is going on, which matters where the data are thin and fades as they grow: half a person in every cell of a 2 × 2 table with an empty cell, which is Firth's correction, and the same fix for quasi-complete separation in a regression; ridge regression on a near copy of a column, what lambda does to the design matrix and to the coefficients, and how glmnet fits it, with alpha choosing the penalty and cross-validation choosing lambda; the lasso and the elastic net as the same call with a different alpha, and why the lasso deletes where ridge shares; and why a penalized exposure coefficient is not an effect estimate, since shrinkage is bias by construction and deleting confounders lets confounding back in.",
      notes: asset("/notes/week10_penalized_regression.pdf"),
    },
    {
      topic: "Week 11: Survival Analysis: Cox and AFT Models",
      description:
        "Regression for the time to the event itself, on two simulated trials in which treatment moves every event time 40% later: the Cox model, with the baseline hazard as a nuisance function and the hazard ratio as its one number; what that number is when the hazards are not proportional, an interaction between the exposure and time on data split with survSplit(), and why a moving hazard ratio cannot be read as a changing effect; accelerated failure time models and the survival time ratio, with the exponential, Weibull, and generalized gamma distributions as a ladder of baseline hazards, and what a wrong baseline does to the exposure coefficient; and turning either model into survival curves, risks, and risk differences, standardized over the confounders in an observational study.",
      notes: asset("/notes/week11_survival_models.pdf"),
    },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Lectures</h1>

      {/* Intro section */}
      <div className="mb-8 text-gray-700 space-y-4">
        <p>
          This page contains the course lecture notes, organized by week. Each row
          corresponds to a week of the course, with a short description of its
          contents. The notes open via the icon on the right (Week 0 as a web
          page, later weeks as PDF files).
        </p>

        <ul className="space-y-2">
          <li className="flex items-center gap-2">
            <BookOpenIcon className="h-6 w-6 text-blue-600" />
            <span>Opens the written lecture notes for that week (PDF).</span>
          </li>
        </ul>

        <p>
          Notes for later weeks are posted here as the course progresses. We
          recommend reading the notes before class and revisiting them alongside
          the labs.
        </p>
      </div>

      {/* Table of lectures */}
      <table className="w-full border-collapse">
        <tbody>
          {lectures.map((lec, idx) => (
            <tr
              key={lec.topic}
              className={`${
                idx % 2 === 0 ? "bg-gray-50" : "bg-white"
              } border-b border-dotted border-gray-950 ${
                idx === 0 ? "border-t border-dotted border-gray-950" : ""
              }`}
            >
              {/* Topic with subtitle */}
              <td className="px-4 py-2">
                <div className="font-medium">{lec.topic}</div>
                <div className="text-sm text-gray-600">{lec.description}</div>
              </td>

              {/* Icons (right) */}
              <td className="px-4 py-2 text-right">
                <div className="flex justify-end gap-6">
                  {lec.notes && (
                    <a
                      href={lec.notes}
                      className="text-blue-600 hover:text-blue-800"
                      title="Lecture notes (PDF)"
                    >
                      <BookOpenIcon className="h-8 w-8" />
                    </a>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

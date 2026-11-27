// src/app/labs/page.tsx
import React from "react";
import {
  DocumentTextIcon,
  ArchiveBoxArrowDownIcon,
  KeyIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { asset } from "@/site.config";

type Lab = {
  topic: string;
  description: string;
  handout: string;
  starter: string;
  solutions?: string;
};

export default function LabsPage() {
  const labs: Lab[] = [
    {
      topic: "Lab 1: Emulating a Target Trial with ICU Data",
      description:
        "Build an analytic dataset from the eICU demo database, from protocol and eligibility through exposure, outcome, and quality control.",
      handout: asset("/labs/lab1.html"),
      starter: asset("/labs/lab1_starter.zip"),
      solutions: asset("/labs/lab1_solutions.zip"),
    },
    {
      topic: "Lab 2: The Case-Cohort Design",
      description:
        "Draw a 20% subcohort plus all cases from the Lab 1 cohort, build the time-varying weights, and check weighted risk-curve, risk-ratio, and risk-difference estimates against the fully enumerated cohort.",
      handout: asset("/labs/lab2.html"),
      starter: asset("/labs/lab2_starter.zip"),
      solutions: asset("/labs/lab2_solutions.zip"),
    },
    {
      topic: "Lab 3: Three Questions",
      description:
        "Fit one logistic regression to the Lab 1 cohort before asking any question, then read the same printout three times — descriptively, predictively, and causally — writing down the estimand and the assumptions each reading needs.",
      handout: asset("/labs/lab3.html"),
      starter: asset("/labs/lab3_starter.zip"),
      solutions: asset("/labs/lab3_solutions.zip"),
    },
    {
      topic: "Lab 4: Dissect a Regression Model",
      description:
        "Turn one dial of one model at a time on the Lab 1 cohort: change the link (identity, log, logit) and compare fitted values; add an offset and watch a risk ratio become a rate ratio; fit death against age as a line, a spline, and a saturated model, and visualize the parametric-to-nonparametric spectrum.",
      handout: asset("/labs/lab4.html"),
      starter: asset("/labs/lab4_starter.zip"),
      solutions: asset("/labs/lab4_solutions.zip"),
    },
    {
      topic: "Lab 5: Fit the GLM Family to a Single Outcome",
      description:
        "Fit Lab 3's model as a logistic, log-binomial, Poisson (with and without the person-time offset), and linear probability model; watch which fits converge and what each reports for the exposure; compare predicted probabilities; fit death against age as a line, a spline, and a saturated model (carried over from Lab 4); then compute the logistic fit's residuals, leverage, and Cook's distance by hand.",
      handout: asset("/labs/lab5.html"),
      starter: asset("/labs/lab5_starter.zip"),
      solutions: asset("/labs/lab5_solutions.zip"),
    },
    {
      topic: "Lab 6: Compute Variance Three Ways",
      description:
        "No dataset this time: build a world in which the truth is known, compute the model-based and robust (HC0 to HC3) sandwiches by hand and with the sandwich package, see what R, Stata, and SAS each print by default for the same model, then draw thousands of samples to see which standard error matches the spread of the estimates, with and without heteroscedasticity; finish with the bootstrap by hand and with boot(), and put the bootstrap inside the simulation to check its coverage too.",
      handout: asset("/labs/lab6.html"),
      starter: asset("/labs/lab6_starter.zip"),
      solutions: asset("/labs/lab6_solutions.zip"),
    },
    {
      topic: "Lab 7: Fit a Partially Linear Model",
      description:
        "We explore the effect of quitting smoking on weight change in the NHEFS data, but with different ways of modelling the confounders, including natural cubic splines with ns(). We learn to read complex model output through predictions and rather than coefficients. We use a simple super learner to chooses the nuisance models for the outcome and the propensity score, each cross-fitted, and then use residual-on-residual regression with a robust standard error, compared to parametric results.",
      handout: asset("/labs/lab7.html"),
      starter: asset("/labs/lab7_starter.zip"),
      solutions: asset("/labs/lab7_solutions.zip"),
    },
    {
      topic: "Lab 8: OLS Instability and Regularization",
      description:
        "We return to the effect of quitting smoking on weight change in the NHEFS data, this time with an adjustment set that is larger than it should be: nine confounders plus fifty simulated noise columns that are nearly copies of one another. We watch least-squares coefficients become unstable as the noise columns correlate, fit ridge, lasso, and elastic net regressions with glmnet(), read their coefficient paths, and use cross-validation to choose the penalty. We then look at what each penalty does to the exposure coefficient, and move the penalty to the nuisance models instead: a super learner with penalized candidates for the outcome and the propensity score, each cross-fitted, followed by residual-on-residual regression with a robust standard error.",
      handout: asset("/labs/lab8.html"),
      starter: asset("/labs/lab8_starter.zip"),
      solutions: asset("/labs/lab8_solutions.zip"),
    },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Labs</h1>

      <div className="mb-8 text-gray-700 space-y-4">
        <p>
          Labs are hands-on R sessions that provide an opportunity to practice
          deploying concepts learned in the lectures. Each lab has a handout you
          can read in the browser and a starter bundle (project file, scripts,
          and README) to download and work from. Lab deliverables are yours to
          keep; they are not collected or graded.
        </p>

        <ul className="space-y-2">
          <li className="flex items-center gap-2">
            <DocumentTextIcon className="h-6 w-6 text-blue-600" />
            <span>Opens the lab handout in the browser.</span>
          </li>
          <li className="flex items-center gap-2">
            <ArchiveBoxArrowDownIcon className="h-6 w-6 text-blue-600" />
            <span>Downloads the starter files (zip).</span>
          </li>
          <li className="flex items-center gap-2">
            <KeyIcon className="h-6 w-6 text-blue-600" />
            <span>
              Downloads the answer packet (answer key and completed scripts).
              Unzip it into your lab folder, next to the starter files.
            </span>
          </li>
        </ul>

        <p>
          Each starter bundle can be downloaded as a self-contained file that
          includes everything you need to run the lab. Material for later labs
          will be posted here as the course progresses. Datasets used in the
          lecture notes live on the{" "}
          <Link href="/data" className="text-blue-600 hover:underline">
            Data page
          </Link>
          .
        </p>
      </div>

      <table className="w-full border-collapse">
        <tbody>
          {labs.map((lab, idx) => (
            <tr
              key={lab.topic}
              className={`${
                idx % 2 === 0 ? "bg-gray-50" : "bg-white"
              } border-b border-dotted border-gray-950 ${
                idx === 0 ? "border-t border-dotted border-gray-950" : ""
              }`}
            >
              <td className="px-4 py-2">
                <div className="font-medium">{lab.topic}</div>
                <div className="text-sm text-gray-600">{lab.description}</div>
              </td>
              <td className="px-4 py-2 text-right">
                <div className="flex justify-end gap-6">
                  <a
                    href={lab.handout}
                    className="text-blue-600 hover:text-blue-800"
                    title="Lab handout"
                  >
                    <DocumentTextIcon className="h-8 w-8" />
                  </a>
                  <a
                    href={lab.starter}
                    className="text-blue-600 hover:text-blue-800"
                    title="Starter files (zip)"
                  >
                    <ArchiveBoxArrowDownIcon className="h-8 w-8" />
                  </a>
                  {lab.solutions ? (
                    <a
                      href={lab.solutions}
                      className="text-blue-600 hover:text-blue-800"
                      title="Answer packet (zip)"
                    >
                      <KeyIcon className="h-8 w-8" />
                    </a>
                  ) : (
                    <span aria-hidden="true" className="h-8 w-8" />
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-8 text-sm text-gray-600 space-y-3">
        <p>
          <strong>eICU attribution.</strong> The Lab 1 bundle redistributes the
          eICU Collaborative Research Database Demo (v2.0.1), and the Lab 2,
          Lab 3, Lab 4, and Lab 5 bundles a dataset derived from it, under the{" "}
          <a
            href="https://opendatacommons.org/licenses/odbl/1-0/"
            className="text-blue-600 hover:underline"
          >
            Open Data Commons Open Database License v1.0
          </a>
          . Please cite: Pollard T, Johnson A, Raffa J, Celi LA, Badawi O, Mark
          R. eICU Collaborative Research Database Demo (version 2.0.1).
          PhysioNet, 2021.{" "}
          <a
            href="https://doi.org/10.13026/4mxk-na84"
            className="text-blue-600 hover:underline"
          >
            doi:10.13026/4mxk-na84
          </a>
          ; and the companion paper: Pollard et al., <em>Scientific Data</em>{" "}
          2018;5:180178. Documentation:{" "}
          <a href="https://eicu.mit.edu" className="text-blue-600 hover:underline">
            eicu.mit.edu
          </a>
          .
        </p>
        <p>
          <strong>NHEFS attribution.</strong> The Lab 7 and Lab 8 bundles
          redistribute the NHEFS data (National Health and Nutrition Examination Survey Data I
          Epidemiologic Follow-up Study) as distributed with Hernán MA, Robins
          JM, <em>Causal Inference: What If</em> (Chapman &amp; Hall/CRC, 2020):
          public-use US government survey data, freely available for teaching
          from{" "}
          <a
            href="https://miguelhernan.org/s/nhefs.csv"
            className="text-blue-600 hover:underline"
          >
            miguelhernan.org
          </a>
          . Please cite the book.
        </p>
      </div>
    </main>
  );
}

import { useMemo, useState } from "react";
import { SITE_CONFIG } from "../config/siteConfig";
import { FadeUp } from "./MotionPrimitives";

type UnitMode = "metric" | "imperial";

function classifyBmi(bmi: number): { label: string; note: string } {
  if (bmi < 18.5) {
    return {
      label: "Underweight",
      note: "A strength-first block with steady nourishment can help build lean mass gradually.",
    };
  }
  if (bmi < 25) {
    return {
      label: "Healthy Range",
      note: "A solid baseline for building strength, aerobic stamina, and long-term movement quality.",
    };
  }
  if (bmi < 30) {
    return {
      label: "Overweight",
      note: "Pairing consistent resistance training with moderate conditioning supports steady body recomposition.",
    };
  }
  return {
    label: "Obese Range",
    note: "Start with approachable low-impact conditioning and coached strength work—and consult a clinician alongside training.",
  };
}

export function BmiCalculator() {
  const [unit, setUnit] = useState<UnitMode>("metric");
  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(68);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(7);
  const [weightLb, setWeightLb] = useState(150);

  const bmiValue = useMemo(() => {
    if (unit === "metric") {
      const m = heightCm / 100;
      if (m <= 0) return 0;
      return weightKg / (m * m);
    }
    const totalInches = heightFt * 12 + heightIn;
    if (totalInches <= 0) return 0;
    return (weightLb / (totalInches * totalInches)) * 703;
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLb]);

  const result = classifyBmi(bmiValue);
  // Marker position clamped between BMI 15 and 38
  const markerPct = Math.min(100, Math.max(0, ((bmiValue - 15) / 23) * 100));

  return (
    <section
      id="bmi"
      className="border-t brass-rule bg-moss py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:items-start">
        <FadeUp className="lg:col-span-5">
          <p className="label-caps text-brass">{SITE_CONFIG.bmi.kicker}</p>
          <h2 className="font-headline section-title mt-3 text-beige">
            {SITE_CONFIG.bmi.heading}
          </h2>
          <p className="prose-measure mt-4 text-[17px] leading-[1.65] text-sage">
            {SITE_CONFIG.bmi.intro}
          </p>

          <div className="mt-8 inline-flex rounded-[4px] border brass-rule bg-pine p-1">
            <button
              type="button"
              onClick={() => setUnit("metric")}
              className={`rounded-[2px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                unit === "metric"
                  ? "bg-brass text-pine"
                  : "text-sage hover:text-beige"
              }`}
            >
              Metric
            </button>
            <button
              type="button"
              onClick={() => setUnit("imperial")}
              className={`rounded-[2px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                unit === "imperial"
                  ? "bg-brass text-pine"
                  : "text-sage hover:text-beige"
              }`}
            >
              Imperial
            </button>
          </div>
        </FadeUp>

        <FadeUp delay={0.1} className="lg:col-span-7">
          <div className="rounded-[4px] border brass-rule bg-pine p-6 md:p-9">
            {unit === "metric" ? (
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="bmi-height-cm"
                      className="label-caps text-sage"
                    >
                      Height (cm)
                    </label>
                    <span className="tabular-nums text-lg font-semibold text-beige">
                      {heightCm} cm
                    </span>
                  </div>
                  <input
                    id="bmi-height-cm"
                    type="range"
                    min={130}
                    max={215}
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="brass-range mt-4"
                  />
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="bmi-weight-kg"
                      className="label-caps text-sage"
                    >
                      Weight (kg)
                    </label>
                    <span className="tabular-nums text-lg font-semibold text-beige">
                      {weightKg} kg
                    </span>
                  </div>
                  <input
                    id="bmi-weight-kg"
                    type="range"
                    min={35}
                    max={150}
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="brass-range mt-4"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <label htmlFor="bmi-ft" className="label-caps block text-sage">
                    Height (ft)
                  </label>
                  <input
                    id="bmi-ft"
                    type="number"
                    min={4}
                    max={7}
                    value={heightFt}
                    onChange={(e) => setHeightFt(Number(e.target.value))}
                    className="mt-2.5 w-full rounded-[4px] border brass-rule bg-moss px-3.5 py-2.5 tabular-nums text-beige focus:border-brass-lit"
                  />
                </div>
                <div>
                  <label htmlFor="bmi-in" className="label-caps block text-sage">
                    Height (in)
                  </label>
                  <input
                    id="bmi-in"
                    type="number"
                    min={0}
                    max={11}
                    value={heightIn}
                    onChange={(e) => setHeightIn(Number(e.target.value))}
                    className="mt-2.5 w-full rounded-[4px] border brass-rule bg-moss px-3.5 py-2.5 tabular-nums text-beige focus:border-brass-lit"
                  />
                </div>
                <div>
                  <label htmlFor="bmi-lb" className="label-caps block text-sage">
                    Weight (lb)
                  </label>
                  <input
                    id="bmi-lb"
                    type="number"
                    min={80}
                    max={350}
                    value={weightLb}
                    onChange={(e) => setWeightLb(Number(e.target.value))}
                    className="mt-2.5 w-full rounded-[4px] border brass-rule bg-moss px-3.5 py-2.5 tabular-nums text-beige focus:border-brass-lit"
                  />
                </div>
              </div>
            )}

            {/* Result display */}
            <div className="mt-9 border-t brass-rule pt-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="label-caps text-brass">Estimated BMI</p>
                  <p className="font-headline tabular-nums mt-1 text-[4rem] leading-none text-beige md:text-[5rem]">
                    {bmiValue.toFixed(1)}
                  </p>
                </div>
                <div className="sm:text-right">
                  <p className="font-editorial text-2xl text-brass-lit">
                    {result.label}
                  </p>
                  <p className="mt-1 max-w-[36ch] text-[15px] leading-[1.55] text-sage">
                    {result.note}
                  </p>
                </div>
              </div>

              {/* Minimal linear scale */}
              <div className="mt-7">
                <div className="relative h-1.5 w-full rounded-[2px] bg-moss">
                  <div
                    aria-hidden="true"
                    className="absolute top-1/2 h-4 w-1 -translate-x-1/2 -translate-y-1/2 bg-brass-lit transition-all duration-300"
                    style={{ left: `${markerPct}%` }}
                  />
                </div>
                <div className="mt-2.5 flex justify-between tabular-nums text-xs text-sage">
                  <span>15</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>38</span>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

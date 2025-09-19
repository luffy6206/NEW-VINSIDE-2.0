import { useMemo, useState } from "react";
import { phq9Questions, scorePHQ9 } from "@/lib/phq9";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const options = [
  { label: "Not at all", value: 0 },
  { label: "Several days", value: 1 },
  { label: "More than half the days", value: 2 },
  { label: "Nearly every day", value: 3 },
];

export default function Survey() {
  const [answers, setAnswers] = useState<number[]>(Array(9).fill(-1));
  const [submitted, setSubmitted] = useState(false);

  const { total, interpretation } = useMemo(
    () => scorePHQ9(answers.filter((v) => v >= 0)),
    [answers],
  );

  const allAnswered = answers.every((v) => v >= 0);

  function setAnswer(idx: number, value: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!allAnswered) return;
    setSubmitted(true);
  }

  function reset() {
    setAnswers(Array(9).fill(-1));
    setSubmitted(false);
  }

  return (
    <div className="container py-10 md:py-14">
      <div className="max-w-3xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            PHQ-9 Depression Questionnaire
          </h1>
          <p className="mt-2 text-muted-foreground">
            Over the last 2 weeks, how often have you been bothered by any of
            the following problems?
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          {phq9Questions.map((q, idx) => (
            <Card key={idx} className="border-muted">
              <CardHeader>
                <CardTitle className="text-base md:text-lg font-semibold flex gap-2">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-secondary text-sm font-bold">
                    {idx + 1}
                  </span>
                  {q}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  className="grid gap-3 md:grid-cols-2"
                  value={answers[idx] >= 0 ? String(answers[idx]) : undefined}
                  onValueChange={(v) => setAnswer(idx, Number(v))}
                >
                  {options.map((opt) => (
                    <label
                      key={opt.value}
                      className="flex items-center gap-3 rounded-md border p-3 hover:bg-accent/40 cursor-pointer"
                    >
                      <RadioGroupItem
                        id={`q${idx}-${opt.value}`}
                        value={String(opt.value)}
                      />
                      <div className="grid">
                        <Label htmlFor={`q${idx}-${opt.value}`}>
                          {opt.label}
                        </Label>
                        <span className="text-xs text-muted-foreground">
                          Score: {opt.value}
                        </span>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}

          <div className="flex items-center justify-between gap-3">
            <Button type="button" variant="ghost" onClick={reset}>
              Reset
            </Button>
            <Button type="submit" disabled={!allAnswered}>
              Submit
            </Button>
          </div>
        </form>

        {submitted && (
          <Card className="mt-8 border-primary/40">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-muted-foreground">
                    Your PHQ-9 Score
                  </div>
                  <div className="text-3xl font-extrabold mt-1">{total}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-muted-foreground">
                    Interpretation
                  </div>
                  <div className="text-xl font-bold mt-1">{interpretation}</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Ranges: 0–4 Minimal, 5–9 Mild, 10–14 Moderate, 15–27 Severe. If
                you are in crisis or considering self-harm, seek immediate help.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

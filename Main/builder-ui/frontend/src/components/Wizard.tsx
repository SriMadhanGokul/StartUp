import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

const STEPS = ["Business info", "Category", "Template", "Content", "Publish"];

/** Full-screen onboarding layout with the 5-step progress bar. `step` is 1-based; 0 hides the stepper. */
export function Wizard({ step, children, back, next, nextLabel, footNote }: {
  step: number; children: React.ReactNode; back?: string; next?: string; nextLabel?: string; footNote?: React.ReactNode;
}) {
  return (
    <div className="wz">
      <div className="wz-top">
        <Link href="/dashboard" className="logo"><div className="mk"><Icon name="layers" /></div>Lumora</Link>
        {step > 0 ? (
          <div className="steps">
            {STEPS.map((s, i) => (
              <span key={s} className="row g10" style={{ gap: 10 }}>
                {i > 0 && <span className={`ln${i < step ? " d" : ""}`} />}
                <span className={`s${i + 1 < step ? " d" : i + 1 === step ? " c" : ""}`}><i>{i + 1 < step ? "✓" : i + 1}</i>{s}</span>
              </span>
            ))}
          </div>
        ) : <div className="f1" />}
        <Link href="/dashboard" className="btn ghost"><Icon name={step > 0 ? "save" : "x"} size={15} />{step > 0 ? "Save & exit" : "Close"}</Link>
      </div>
      <div className="wz-body">{children}</div>
      <div className="wz-foot">
        {back ? <Link href={back} className="btn"><Icon name="chevl" size={15} />Back</Link> : <span className="row g8 sm mut"><Icon name="lock" size={14} />Your website stays private until you choose to publish it.</span>}
        <div className="row g10">
          {footNote ?? (step > 0 && <span className="sm mut">Step {step} of 5</span>)}
          {next && <Link href={next} className="btn pr" style={{ height: 40, padding: "0 20px" }}>{nextLabel ?? "Continue"}<Icon name="chevr" size={15} /></Link>}
        </div>
      </div>
    </div>
  );
}

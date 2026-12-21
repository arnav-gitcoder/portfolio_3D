import { useEffect, useState } from "react";

// A small terminal that types out who Arnav is. Edit `script` to change it.
const script = [
  { cmd: "whoami", out: ["arnav srivastava"] },
  {
    cmd: "cat focus.txt",
    out: [
      "> full-stack web apps (react, node, mongodb)",
      "> mobile apps (flutter, firebase)",
      "> network defense & ethical hacking",
      "> forensics & incident response",
    ],
  },
  {
    cmd: "ls ./projects",
    out: ["voting  homelab  interview-prep  stepsecure  hate-speech"],
  },
];

const Terminal = () => {
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // step = how many commands are fully shown; typed = chars of the current one
  const [step, setStep] = useState(reduceMotion ? script.length : 0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (step >= script.length) return;
    const cmd = script[step].cmd;
    if (typed < cmd.length) {
      const t = setTimeout(() => setTyped(typed + 1), 70);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setStep(step + 1);
      setTyped(0);
    }, 550);
    return () => clearTimeout(t);
  }, [step, typed]);

  return (
    <div className="w-full overflow-hidden text-sm shadow-2xl rounded-2xl bg-[#0d0d0d] text-white/80 md:text-[15px]">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-white/15" />
        <span className="w-3 h-3 rounded-full bg-white/15" />
        <span className="w-3 h-3 rounded-full bg-gold" />
        <span className="ml-3 text-xs tracking-widest uppercase text-white/40">
          arnav@portfolio: ~
        </span>
      </div>
      <div className="px-5 py-5 font-mono leading-relaxed min-h-[260px]">
        {script.slice(0, step + 1).map((line, i) => {
          if (i >= script.length) return null;
          const done = i < step;
          return (
            <div key={line.cmd} className="mb-3">
              <p>
                <span className="text-gold">$</span>{" "}
                {done ? line.cmd : line.cmd.slice(0, typed)}
                {!done && (
                  <span className="inline-block w-2 h-4 ml-0.5 align-middle bg-white/80 animate-pulse" />
                )}
              </p>
              {done &&
                line.out.map((o) => (
                  <p key={o} className="text-white/55 break-words">
                    {o}
                  </p>
                ))}
            </div>
          );
        })}
        {step >= script.length && (
          <p>
            <span className="text-gold">$</span>{" "}
            <span className="inline-block w-2 h-4 align-middle bg-white/80 animate-pulse" />
          </p>
        )}
      </div>
    </div>
  );
};

export default Terminal;

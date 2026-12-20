"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Lock, EyeOff, Eye, Check, LoaderCircle } from "lucide-react";
import RiderWave from "@/components/RiderWave";
import { GoogleG, AppleMark } from "@/components/Brands";

const ease = [0.22, 1, 0.36, 1];
// everything sharpens out of a blur, one after the other
const up = (d) => ({
  initial: { opacity: 0, filter: "blur(10px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
  transition: { delay: d, duration: 0.7, ease },
});

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim());
const isPhone = (v) => /^\+?[\d\s-]{10,}$/.test(v.trim());

function Field({ icon: Icon, state, error, children, right }) {
  // state: "" (untouched), "bad" or "good"
  const ring =
    state === "bad"
      ? "border-[#d9475b] bg-white"
      : state === "good"
        ? "border-leaf bg-white"
        : "border-transparent bg-field focus-within:border-leaf focus-within:bg-white";
  return (
    <div className="relative">
      <label className={`group flex h-[58px] items-center gap-3 rounded-full border-[1.5px] px-5 transition ${ring}`}>
        <Icon size={17} strokeWidth={1.8} className={`shrink-0 transition ${state === "bad" ? "text-forest" : "text-muted group-focus-within:text-forest"}`} />
        {children}
        {right}
      </label>
      <AnimatePresence initial={false}>
        {state === "bad" && error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute left-0 top-full overflow-hidden pl-6 pt-1 text-[11.5px] font-medium text-[#d9475b]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Login({ onLogin, leaving = false }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [keep, setKeep] = useState(true);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);

  const emailOk = isEmail(email) || isPhone(email);
  const passOk = password.length >= 6;
  // a field shows red once you start typing in it (or press Log In with it empty)
  const emailState = email || tried ? (emailOk ? "good" : "bad") : "";
  const passState = password || tried ? (passOk ? "good" : "bad") : "";

  function submit(e) {
    e.preventDefault();
    setTried(true);
    if (!emailOk || !passOk || busy) return;
    setBusy(true);
    onLogin({ email: email.trim(), keep });
  }

  const input = "min-w-0 flex-1 bg-transparent text-[14px] font-semibold text-forest outline-none placeholder:font-medium placeholder:text-[#a8aa9f]";

  return (
    <div className="absolute inset-0 flex flex-col overflow-y-auto bg-white [scrollbar-width:none]">
      {/* green hero drops down from the top */}
      <motion.div
        initial={{ y: "-100%", opacity: 0.4 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease }}
        className="relative h-[min(283px,max(220px,36svh))] shrink-0 overflow-hidden rounded-b-[30px]"
        style={{ background: "linear-gradient(155deg, #3f5f17 0%, #5f8d24 45%, #8fd13d 100%)" }}
      >
        <motion.div {...up(0.25)} className="absolute left-[max(1.6rem,calc(50%-13.5rem))] top-[calc(max(env(safe-area-inset-top),20px)+26px)] text-white lg:top-[84px]">
          <p className="text-[25px] font-extrabold leading-none tracking-[-0.02em]">
            Food<span className="text-[#b3ea5e]">ie</span>.
          </p>
          {/* on the way to the home page, everything but the green and the name fades away */}
          <p className={`mt-3 text-[12.5px] font-medium leading-[1.45] text-white/80 transition-[opacity,filter] duration-300 ${leaving ? "opacity-0 blur-[6px]" : ""}`}>
            Hot meals,
            <br />
            right at your door.
          </p>
        </motion.div>

        {/* the rider rolls in from the right */}
        <motion.div
          initial={{ x: "120%" }}
          animate={{ x: 0 }}
          transition={{ delay: 0.62, duration: 0.42, ease: "easeOut" }}
          className="absolute bottom-[14px] right-[max(22px,calc(50%-178px))] h-[min(200px,calc(100%-62px))] aspect-[780/804]"
        >
          <RiderWave className={`h-full w-full transition-[opacity,filter] duration-300 ${leaving ? "opacity-0 blur-[6px]" : ""}`} />
        </motion.div>
      </motion.div>

      {/* form */}
      <form onSubmit={submit} noValidate className={`transition-[opacity,filter] duration-300 ${leaving ? "opacity-0 blur-[6px]" : ""} mx-auto w-full max-w-[28rem] flex-1 px-[1.6rem] pb-10 pt-[26px]`}>
        <motion.h2 {...up(0.3)} className="text-[24px] font-bold tracking-[-0.02em] text-[#1d2112]">
          Welcome Back
        </motion.h2>

        <motion.div {...up(0.38)} className="mt-5 space-y-[26px]">
          <Field icon={Mail} state={emailState} error="That email doesn't look right">
            <input type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email or phone" className={input} />
          </Field>
          <Field
            icon={Lock}
            state={passState}
            error="Use at least 6 characters"
            right={
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="text-muted">
                {show ? <Eye size={17} strokeWidth={1.8} /> : <EyeOff size={17} strokeWidth={1.8} />}
              </button>
            }
          >
            <input type={show ? "text" : "password"} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className={input} />
          </Field>
        </motion.div>

        <motion.div {...up(0.44)} className="mt-[28px] flex items-center justify-between text-[12.5px]">
          <button type="button" onClick={() => setKeep((k) => !k)} className="flex items-center gap-2.5 font-medium text-[#4a4d42]">
            <span className={`grid h-[19px] w-[19px] place-items-center rounded-[5px] transition ${keep ? "bg-leaf" : "border-[1.5px] border-[#cfd2c6] bg-white"}`}>
              {keep && <Check size={12} strokeWidth={3} className="text-forest" />}
            </span>
            Keep me signed in
          </button>
          <button type="button" className="font-bold text-[#5e8a25]">
            Forgot Password?
          </button>
        </motion.div>

        <motion.button
          initial={{ opacity: 0.2, filter: "blur(12px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.5, duration: 0.8, ease }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="mt-[26px] grid h-[56px] w-full place-items-center rounded-full text-[15px] font-bold text-white shadow-[0_12px_24px_-14px_rgba(63,95,23,0.9)]"
          style={{ background: "linear-gradient(90deg, #3f5f17 0%, #6a9a28 55%, #8fd13d 100%)" }}
        >
          {busy ? <LoaderCircle size={22} strokeWidth={2.4} className="animate-spin" /> : "Log In"}
        </motion.button>

        <motion.div {...up(0.56)} className="mt-[26px] flex items-center gap-3 text-[11.5px] font-medium text-[#a8aa9f]">
          <span className="h-px flex-1 bg-[#ecede6]" />
          Or continue with
          <span className="h-px flex-1 bg-[#ecede6]" />
        </motion.div>

        <motion.div {...up(0.62)} className="mt-[18px] grid grid-cols-2 gap-3.5">
          <button type="button" className="flex h-[55px] items-center justify-center gap-2.5 rounded-full bg-field text-[14px] font-bold text-[#1d2112]">
            <GoogleG className="h-[18px] w-[18px]" /> Google
          </button>
          <button type="button" className="flex h-[55px] items-center justify-center gap-2.5 rounded-full bg-field text-[14px] font-bold text-[#1d2112]">
            <AppleMark className="h-[18px] w-[18px]" /> Apple
          </button>
        </motion.div>

        <motion.p {...up(0.68)} className="mt-[26px] text-center text-[12.5px] font-medium text-[#8b8e82]">
          Don&apos;t have an account? <button type="button" className="font-bold text-[#5e8a25]">Sign Up</button>
        </motion.p>
      </form>
    </div>
  );
}

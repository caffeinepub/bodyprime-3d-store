import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Lock, LogOut, Mail, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { User } from "../App";

interface LoginPanelProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onLogin: (user: User) => void;
  onLogout: () => void;
}

export default function LoginPanel({
  isOpen,
  onClose,
  user,
  onLogin,
  onLogout,
}: LoginPanelProps) {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupName, setSignupName] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      onLogin({ email: loginEmail });
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupEmail && signupPassword && signupName) {
      onLogin({ email: signupEmail });
    }
  };

  const inputStyle = {
    background: "#0f1416",
    border: "1px solid #00ff8833",
    color: "#f2f5f7",
    borderRadius: "8px",
    padding: "10px 14px 10px 40px",
    width: "100%",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            style={{
              background: "rgba(0,0,0,0.8)",
              backdropFilter: "blur(6px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              className="w-full max-w-sm rounded-2xl overflow-hidden"
              style={{
                background: "#0a0a0a",
                border: "1px solid #00ff8844",
                boxShadow: "0 0 60px #00ff8822",
              }}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 260 }}
              data-ocid="login.dialog"
            >
              <div
                className="flex items-center justify-between px-6 py-5"
                style={{ borderBottom: "1px solid #00ff8822" }}
              >
                <h2 className="font-black uppercase tracking-widest text-white text-sm">
                  LOGIN / SIGNUP
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  style={{ color: "#a7b0b6" }}
                  data-ocid="login.close_button"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6">
                {user ? (
                  <div
                    className="flex flex-col items-center gap-4 py-4"
                    data-ocid="login.success_state"
                  >
                    <CheckCircle size={48} color="#00ff88" />
                    <div className="text-center">
                      <p className="font-black text-lg text-white">
                        WELCOME BACK!
                      </p>
                      <p className="text-sm mt-1" style={{ color: "#a7b0b6" }}>
                        {user.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onLogout();
                        onClose();
                      }}
                      className="btn-outline-green flex items-center gap-2 px-6 py-3 text-sm w-full justify-center"
                      data-ocid="login.logout.button"
                    >
                      <LogOut size={14} />
                      LOGOUT
                    </button>
                  </div>
                ) : (
                  <Tabs defaultValue="login">
                    <TabsList
                      className="w-full mb-6"
                      style={{
                        background: "#0f1416",
                        border: "1px solid #00ff8822",
                      }}
                    >
                      <TabsTrigger
                        value="login"
                        className="flex-1 data-[state=active]:text-black font-bold uppercase text-xs tracking-wider"
                        data-ocid="login.login.tab"
                      >
                        LOGIN
                      </TabsTrigger>
                      <TabsTrigger
                        value="signup"
                        className="flex-1 data-[state=active]:text-black font-bold uppercase text-xs tracking-wider"
                        data-ocid="login.signup.tab"
                      >
                        SIGN UP
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="login">
                      <form
                        onSubmit={handleLogin}
                        className="flex flex-col gap-4"
                      >
                        <div className="relative">
                          <Mail
                            size={16}
                            color="#a7b0b6"
                            className="absolute left-3 top-1/2 -translate-y-1/2"
                          />
                          <input
                            type="email"
                            placeholder="Email address"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            style={inputStyle}
                            data-ocid="login.email.input"
                          />
                        </div>
                        <div className="relative">
                          <Lock
                            size={16}
                            color="#a7b0b6"
                            className="absolute left-3 top-1/2 -translate-y-1/2"
                          />
                          <input
                            type="password"
                            placeholder="Password"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            style={inputStyle}
                            data-ocid="login.password.input"
                          />
                        </div>
                        <motion.button
                          type="submit"
                          className="btn-green w-full py-3 text-sm mt-2"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          data-ocid="login.submit.button"
                        >
                          LOGIN
                        </motion.button>
                      </form>
                    </TabsContent>

                    <TabsContent value="signup">
                      <form
                        onSubmit={handleSignup}
                        className="flex flex-col gap-4"
                      >
                        <input
                          type="text"
                          placeholder="Full name"
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          style={{ ...inputStyle, paddingLeft: "14px" }}
                          data-ocid="login.name.input"
                        />
                        <div className="relative">
                          <Mail
                            size={16}
                            color="#a7b0b6"
                            className="absolute left-3 top-1/2 -translate-y-1/2"
                          />
                          <input
                            type="email"
                            placeholder="Email address"
                            value={signupEmail}
                            onChange={(e) => setSignupEmail(e.target.value)}
                            style={inputStyle}
                            data-ocid="login.signup_email.input"
                          />
                        </div>
                        <div className="relative">
                          <Lock
                            size={16}
                            color="#a7b0b6"
                            className="absolute left-3 top-1/2 -translate-y-1/2"
                          />
                          <input
                            type="password"
                            placeholder="Create password"
                            value={signupPassword}
                            onChange={(e) => setSignupPassword(e.target.value)}
                            style={inputStyle}
                            data-ocid="login.signup_password.input"
                          />
                        </div>
                        <motion.button
                          type="submit"
                          className="btn-green w-full py-3 text-sm mt-2"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          data-ocid="login.signup.submit_button"
                        >
                          CREATE ACCOUNT
                        </motion.button>
                      </form>
                    </TabsContent>
                  </Tabs>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

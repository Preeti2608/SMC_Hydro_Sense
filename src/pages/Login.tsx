import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Droplets, Shield, Eye } from "lucide-react";
import type { UserRole } from "@/data/mockData";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("operator");
  const [error, setError] = useState("");
  //const { login } = useAuth();
  const navigate = useNavigate();

  //changed from const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!username.trim()) {
    setError("Please enter a username");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, username, password);
    navigate("/dashboard");
  } catch (err: any) {
    setError("Invalid email or password");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      {/* Decorative grid background */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "linear-gradient(hsl(185 70% 50% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(185 70% 50% / 0.3) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      <div className="w-full max-w-md relative">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-4 glow-cyan">
            <Droplets className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">SMC Water Monitor</h1>
          <p className="text-sm text-muted-foreground mt-1">Solapur Municipal Corporation</p>
          <p className="text-xs text-muted-foreground">Smart Water Pressure Monitoring System</p>
        </div>

        {/* Login Card */}
        <div className="scada-card border border-border">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-xs text-muted-foreground uppercase tracking-wider">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(""); }}
                placeholder="Enter username"
                className="bg-background border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs text-muted-foreground uppercase tracking-wider">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(""); }}
                placeholder="Enter password"
                className="bg-background border-border"
              />
            </div>

            {/* Role Selection */}
            <div className="space-y-2">
              <Label className="text-xs text-muted-foreground uppercase tracking-wider">Role</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("admin")}
                  className={`flex items-center justify-center gap-2 p-3 rounded-md border text-sm transition-all ${
                    role === "admin"
                      ? "border-primary bg-primary/10 text-primary glow-cyan"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  <Shield className="h-4 w-4" />
                  Admin
                </button>
                <button
                  type="button"
                  onClick={() => setRole("operator")}
                  className={`flex items-center justify-center gap-2 p-3 rounded-md border text-sm transition-all ${
                    role === "operator"
                      ? "border-primary bg-primary/10 text-primary glow-cyan"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  <Eye className="h-4 w-4" />
                  Operator
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-destructive">{error}</p>
            )}

            <Button type="submit" className="w-full glow-cyan">
              Sign In
            </Button>

            <p className="text-[10px] text-center text-muted-foreground">
              Welcome
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

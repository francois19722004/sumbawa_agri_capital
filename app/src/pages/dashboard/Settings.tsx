import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Settings() {
  const { user, signOut } = useAuth();

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="lg:col-span-2"
      >
        <Card>
          <CardHeader>
            <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ochre-700">
              [ Profile ]
            </span>
            <CardTitle className="mt-2">Your details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <Field label="Email">
              <Input value={user?.email ?? ""} readOnly />
            </Field>
            <Field label="Display name">
              <Input placeholder="How you would like to be addressed" />
            </Field>
            <Field label="Entity / family office">
              <Input placeholder="Optional" />
            </Field>
            <Field label="Phone (for distributions and signatures)">
              <Input placeholder="+33 ..." />
            </Field>
            <div className="flex justify-end pt-2">
              <Button>Save changes</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        className="flex flex-col gap-6"
      >
        <Card>
          <CardHeader>
            <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ochre-700">
              [ Security ]
            </span>
            <CardTitle className="mt-2">Sign-in</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-volcanic-900/10 pb-3">
              <span className="text-volcanic-900/65">Provider</span>
              <span className="font-medium text-volcanic-900">
                {user?.app_metadata?.provider ?? "email"}
              </span>
            </div>
            <div className="flex justify-between border-b border-volcanic-900/10 pb-3">
              <span className="text-volcanic-900/65">JWT signing</span>
              <span className="font-medium text-volcanic-900">Asymmetric (RS256)</span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-volcanic-900/65">2FA</span>
              <span className="font-medium text-ochre-700">Coming soon</span>
            </div>
            <Button
              variant="outline"
              className="mt-3 w-full"
              onClick={() => signOut()}
            >
              Sign out everywhere
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ochre-700">
              [ Preferences ]
            </span>
            <CardTitle className="mt-2">Communication</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-volcanic-900/75">
            <Pref label="Quarterly letters" defaultEnabled />
            <Pref label="Distribution alerts" defaultEnabled />
            <Pref label="Operational updates" defaultEnabled={false} />
            <Pref label="Marketing" defaultEnabled={false} />
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[0.6rem] uppercase tracking-[0.2em] text-volcanic-900/55">
        {label}
      </span>
      {children}
    </label>
  );
}

function Pref({ label, defaultEnabled }: { label: string; defaultEnabled: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span>{label}</span>
      <input
        type="checkbox"
        defaultChecked={defaultEnabled}
        className="h-4 w-4 accent-volcanic-900"
      />
    </div>
  );
}

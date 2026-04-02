import { User, Lock, Bell, Info } from "lucide-react";
import Card from "@/components/Card";
import Link from "next/link";

export default function SettingsPage() {
  return (
    <div className="space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-semibold text-white">Settings</h1>
        <p className="text-gray-400 text-sm">
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Card */}
      <Card className="p-6 border border-white/10 bg-white/5 backdrop-blur">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-teal-500 flex items-center justify-center text-xl font-bold text-white">
            W
          </div>

          <div>
            <h2 className="font-semibold text-lg text-white">Woraprat</h2>
            <p className="text-gray-400 text-sm">
              woraprat@smartboat.com
            </p>
            <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full">
              Administrator
            </span>
          </div>
        </div>

        <div className="border-t border-white/10 my-6"></div>

        <Link href="/settings/profile">
        <SettingItem
        icon={<User size={18} />}
         title="Edit Profile"
            desc="Update your personal information"
            />
         </Link>

        <Link href="/settings/password">
    <SettingItem
    icon={<Lock size={18} />}
    title="Change Password"
    desc="Update your security credentials"
        />
        </Link>
      </Card>

      {/* Preferences */}
      <Card className="p-6 border border-white/10 bg-white/5 backdrop-blur">
        <h2 className="mb-4 font-medium text-white">Preferences</h2>

        <div className="flex items-center justify-between">
          <div className="flex gap-3 items-center">
            <div className="p-3 rounded-lg bg-green-500/20 text-green-400">
              <Bell size={18} />
            </div>
            <div>
              <p className="text-white">Notifications</p>
              <p className="text-sm text-gray-400">
                Receive system alerts and updates
              </p>
            </div>
          </div>

          {/* Toggle */}
          <div className="w-11 h-6 bg-gray-600 rounded-full relative cursor-pointer">
            <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5 transition"></div>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card className="p-6 border border-white/10 bg-white/5 backdrop-blur">
        <SettingItem
          icon={<Info size={18} />}
          title="About Us"
          desc="Learn more about our team"
        />
      </Card>
    </div>
  );
}

function SettingItem({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-center justify-between py-4 px-2 rounded-xl cursor-pointer hover:bg-white/5 transition">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-blue-500/20 text-blue-400">
          {icon}
        </div>
        <div>
          <p className="text-white font-medium">{title}</p>
          <p className="text-sm text-gray-400">{desc}</p>
        </div>
      </div>

      <span className="text-gray-500">›</span>
    </div>
  );
}
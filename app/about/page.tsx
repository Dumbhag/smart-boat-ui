import Card from "@/components/Card";
import { GraduationCap, Mail } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="space-y-8">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-semibold">About Us</h1>
        <p className="text-gray-400 text-sm">
          Meet the team behind Smart Boat
        </p>
      </div>

      {/* University */}
      <Card className="p-6 flex gap-4 items-start">
        <div className="w-14 h-14 rounded-xl bg-teal-500 flex items-center justify-center text-white">
          <GraduationCap />
        </div>

        <div>
          <h2 className="font-semibold text-lg">
            Chulalongkorn University
          </h2>
          <p className="text-gray-400 text-sm mb-2">
            Faculty of Engineering
          </p>
          <p className="text-sm text-gray-400 leading-relaxed">
            This project is developed as part of the Senior Project in Computer Engineering.
            Our goal is to create an intelligent boat control system that leverages AI and IoT
            technologies to enhance maritime navigation and safety.
          </p>
        </div>
      </Card>

      {/* Team */}
      <div>
        <h2 className="mb-4 font-medium">Our Team</h2>

        <div className="grid grid-cols-2 gap-6">

          <TeamCard name="Woraprat Chaivakul" role="Full Stack Developer" email="woraprat@smartboat.com" color="bg-teal-500" initial="W" />
          <TeamCard name="Somchai Prasert" role="AI Engineer" email="somchai@smartboat.com" color="bg-blue-500" initial="S" />
          <TeamCard name="Anchana Wongsa" role="UI/UX Designer" email="anchana@smartboat.com" color="bg-purple-500" initial="A" />
          <TeamCard name="Precha Tanaka" role="IoT Specialist" email="precha@smartboat.com" color="bg-orange-500" initial="P" />

        </div>
      </div>

      {/* Project Info */}
      <Card className="p-6 space-y-4">
        <h2 className="font-medium">Project Information</h2>

        <InfoRow label="Version" value="1.0.0" />
        <InfoRow label="Release Date" value="March 2026" />
        <InfoRow label="Technologies" value="React, TypeScript, Tailwind CSS, IoT" />
        <InfoRow label="License" value="Academic Use Only" />
      </Card>

    </div>
  );
}

function TeamCard({
  name,
  role,
  email,
  color,
  initial,
}: {
  name: string;
  role: string;
  email: string;
  color: string;
  initial: string;
}) {
  return (
    <Card className="p-5 space-y-4">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center text-white font-bold`}>
          {initial}
        </div>

        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-teal-400">{role}</p>
          <p className="text-xs text-gray-400 flex items-center gap-1">
            <Mail size={12} /> {email}
          </p>
        </div>
      </div>

      {/* fake buttons */}
      <div className="flex gap-3">
        <div className="flex-1 h-8 bg-white/10 rounded-lg"></div>
        <div className="flex-1 h-8 bg-white/10 rounded-lg"></div>
      </div>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm border-b border-white/10 pb-2">
      <span className="text-gray-400">{label}</span>
      <span>{value}</span>
    </div>
  );
}
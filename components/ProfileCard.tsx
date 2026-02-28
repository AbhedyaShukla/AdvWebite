import Image from "next/image";

interface ProfileCardProps {
  name: string;
  qualification: string;
  enrollment: string;
  focus: string;
  photograph?: string;
}

export default function ProfileCard({
  name,
  qualification,
  enrollment,
  focus,
  photograph,
}: ProfileCardProps) {
  return (
    <div className="card text-center">
      {/* Profile Photo or Initials Fallback */}
      {photograph ? (
        <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
          <Image
            src={photograph}
            alt={name}
            width={96}
            height={96}
            className="w-full h-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="w-24 h-24 mx-auto mb-4 bg-navy-100 rounded-full flex items-center justify-center">
          <span className="text-navy-600 font-serif font-bold text-2xl">
            {name
              .split(" ")
              .filter((n) => n !== "Adv.")
              .map((n) => n[0])
              .join("")}
          </span>
        </div>
      )}
      <h3 className="font-serif font-semibold text-navy-800 text-lg">
        {name}
      </h3>
      <p className="text-charcoal-500 text-sm mt-1">{qualification}</p>
      <p className="text-charcoal-400 text-xs mt-1">
        Enrollment: {enrollment}
      </p>
      <div className="mt-3 pt-3 border-t border-charcoal-100">
        <p className="text-sm text-navy-600 font-medium">{focus}</p>
      </div>
    </div>
  );
}

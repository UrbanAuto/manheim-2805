import { 
  Car, 
  Check, 
  X, 
  AlertTriangle, 
  Key, 
  Gauge, 
  Droplets, 
  Play, 
  Wind, 
  Paintbrush, 
  ShieldCheck, 
  FileText, 
  CircleCheck,
  CircleAlert,
  ExternalLink
} from "lucide-react";

// Types
interface DamageItem {
  description: string;
  condition: string;
  type: string;
  image?: string;
  severity: "none" | "minor" | "moderate" | "severe";
}

interface TireInfo {
  position: string;
  brand: string;
  depth: string;
  size: string;
}

// Severity color mapping
const severityColors = {
  none: "#666666",
  minor: "#D4A017",
  moderate: "#E67E22",
  severe: "#C0392B",
};

// Component for status icons
const StatusIcon = ({ 
  icon: Icon, 
  label, 
  status, 
  value 
}: { 
  icon: React.ElementType; 
  label: string; 
  status: "pass" | "fail" | "warning" | "info"; 
  value?: string;
}) => {
  const statusColors = {
    pass: "text-green-600",
    fail: "text-red-600",
    warning: "text-amber-500",
    info: "text-blue-600",
  };

  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <div className={`${statusColors[status]}`}>
        <Icon size={28} />
      </div>
      <span className="text-xs text-gray-600 leading-tight">{label}</span>
      {value && <span className="text-xs font-semibold">{value}</span>}
    </div>
  );
};

// Auto Grade Badge
const AutoGradeBadge = ({ grade }: { grade: number }) => (
  <div className="flex flex-col items-center">
    <div className="relative w-14 h-14 flex items-center justify-center">
      <svg viewBox="0 0 36 36" className="w-14 h-14 transform -rotate-90">
        <path
          className="text-gray-200"
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <path
          className="text-blue-600"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${(grade / 5) * 100}, 100`}
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
      </svg>
      <span className="absolute text-lg font-bold text-gray-800">{grade}</span>
    </div>
    <span className="text-xs text-gray-600 mt-1">Auto-Grade</span>
  </div>
);

// Vehicle Diagram Component
const VehicleDiagram = ({ 
  view, 
  damagePoints 
}: { 
  view: "top" | "left" | "right"; 
  damagePoints: Array<{ x: number; y: number; severity: string }>;
}) => {
  return (
    <div className="relative w-full h-36 bg-white flex items-center justify-center">
      {/* Simplified vehicle outline */}
      {view === "top" && (
        <svg viewBox="0 0 120 200" className="h-full">
          <path
            d="M30 20 L90 20 Q100 20 100 30 L100 40 Q105 45 105 55 L105 145 Q105 155 100 160 L100 170 Q100 180 90 180 L30 180 Q20 180 20 170 L20 160 Q15 155 15 145 L15 55 Q15 45 20 40 L20 30 Q20 20 30 20 Z"
            fill="none"
            stroke="#333"
            strokeWidth="2"
          />
          {/* Windows */}
          <path d="M35 35 L85 35 Q88 35 88 38 L88 55 L32 55 L32 38 Q32 35 35 35 Z" fill="none" stroke="#333" strokeWidth="1" />
          <path d="M32 60 L88 60 L88 90 L32 90 Z" fill="none" stroke="#333" strokeWidth="1" />
          <path d="M32 95 L88 95 L88 125 L32 125 Z" fill="none" stroke="#333" strokeWidth="1" />
          <path d="M35 155 L85 155 Q88 155 88 152 L88 135 L32 135 L32 152 Q32 155 35 155 Z" fill="none" stroke="#333" strokeWidth="1" />
          {/* Wheels */}
          <ellipse cx="20" cy="45" rx="8" ry="12" fill="#333" />
          <ellipse cx="100" cy="45" rx="8" ry="12" fill="#333" />
          <ellipse cx="20" cy="145" rx="8" ry="12" fill="#333" />
          <ellipse cx="100" cy="145" rx="8" ry="12" fill="#333" />
          {/* Damage points */}
          {damagePoints.map((point, i) => (
            <circle
              key={i}
              cx={point.x}
              cy={point.y}
              r="8"
              fill={severityColors[point.severity as keyof typeof severityColors]}
              stroke="#fff"
              strokeWidth="2"
            />
          ))}
        </svg>
      )}
      {view === "left" && (
        <svg viewBox="0 0 200 80" className="w-full max-w-xs">
          <path
            d="M20 50 L30 50 L35 35 L60 20 L140 20 L165 35 L170 50 L180 50 L180 55 L170 55 L170 60 L30 60 L30 55 L20 55 Z"
            fill="none"
            stroke="#333"
            strokeWidth="2"
          />
          {/* Windows */}
          <path d="M62 22 L75 22 L75 35 L62 35 Z" fill="none" stroke="#333" strokeWidth="1" />
          <path d="M80 22 L110 22 L110 35 L80 35 Z" fill="none" stroke="#333" strokeWidth="1" />
          <path d="M115 22 L138 22 L138 35 L115 35 Z" fill="none" stroke="#333" strokeWidth="1" />
          {/* Wheels */}
          <circle cx="50" cy="55" r="15" fill="none" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="55" r="10" fill="#333" />
          <circle cx="150" cy="55" r="15" fill="none" stroke="#333" strokeWidth="2" />
          <circle cx="150" cy="55" r="10" fill="#333" />
          {/* Damage points */}
          {damagePoints.map((point, i) => (
            <circle
              key={i}
              cx={point.x}
              cy={point.y}
              r="6"
              fill={severityColors[point.severity as keyof typeof severityColors]}
              stroke="#fff"
              strokeWidth="2"
            />
          ))}
        </svg>
      )}
      {view === "right" && (
        <svg viewBox="0 0 200 80" className="w-full max-w-xs">
          <path
            d="M20 50 L30 50 L35 35 L60 20 L140 20 L165 35 L170 50 L180 50 L180 55 L170 55 L170 60 L30 60 L30 55 L20 55 Z"
            fill="none"
            stroke="#333"
            strokeWidth="2"
          />
          {/* Windows */}
          <path d="M62 22 L75 22 L75 35 L62 35 Z" fill="none" stroke="#333" strokeWidth="1" />
          <path d="M80 22 L110 22 L110 35 L80 35 Z" fill="none" stroke="#333" strokeWidth="1" />
          <path d="M115 22 L138 22 L138 35 L115 35 Z" fill="none" stroke="#333" strokeWidth="1" />
          {/* Wheels */}
          <circle cx="50" cy="55" r="15" fill="none" stroke="#333" strokeWidth="2" />
          <circle cx="50" cy="55" r="10" fill="#333" />
          <circle cx="150" cy="55" r="15" fill="none" stroke="#333" strokeWidth="2" />
          <circle cx="150" cy="55" r="10" fill="#333" />
          {/* Damage points */}
          {damagePoints.map((point, i) => (
            <circle
              key={i}
              cx={point.x}
              cy={point.y}
              r="6"
              fill={severityColors[point.severity as keyof typeof severityColors]}
              stroke="#fff"
              strokeWidth="2"
            />
          ))}
        </svg>
      )}
    </div>
  );
};

// Wheel Diagram Component  
const WheelDiagram = ({ tires }: { tires: TireInfo[] }) => (
  <div className="flex items-center gap-8">
    <div className="relative">
      <svg viewBox="0 0 180 100" className="w-48">
        {/* Car outline */}
        <rect x="40" y="20" width="100" height="60" rx="10" fill="none" stroke="#333" strokeWidth="2" />
        {/* Wheels */}
        <rect x="25" y="15" width="25" height="12" rx="3" fill="#FFD700" />
        <rect x="130" y="15" width="25" height="12" rx="3" fill="#D4A017" />
        <rect x="25" y="73" width="25" height="12" rx="3" fill="#FFD700" />
        <rect x="130" y="73" width="25" height="12" rx="3" fill="#D4A017" />
      </svg>
    </div>
    <div className="grid grid-cols-5 gap-4 text-sm">
      {tires.map((tire, index) => (
        <div key={index} className="text-center">
          <div className="text-xs text-gray-600">{tire.position}</div>
          <div className="text-xs text-gray-500">{tire.brand}</div>
          <div className="text-lg font-bold">{tire.depth}</div>
          <div className="text-xs text-gray-500">{tire.size}</div>
        </div>
      ))}
    </div>
  </div>
);

// Section Header
const SectionHeader = ({ title, count }: { title: string; count?: number }) => (
  <h2 className="text-[#1a4b8c] font-semibold text-lg border-b border-gray-300 pb-1 mb-4">
    {title} {count !== undefined && <span className="text-gray-500">({count})</span>}
  </h2>
);

// Damage Table Row
const DamageRow = ({ item }: { item: DamageItem }) => (
  <tr className="border-b border-gray-200 hover:bg-gray-50">
    <td className="py-3 px-2">
      <div className="flex items-center gap-2">
        <span 
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: severityColors[item.severity] }}
        />
        <span className="text-[#1a4b8c] font-medium text-sm">{item.description}</span>
      </div>
    </td>
    <td className="py-3 px-2 text-sm text-gray-700">{item.condition}</td>
    <td className="py-3 px-2 text-sm text-gray-700">{item.type}</td>
    <td className="py-3 px-2">
      {item.image && (
        <div className="w-20 h-14 bg-gray-200 rounded overflow-hidden">
          <img src={item.image} alt={item.description} className="w-full h-full object-cover" />
        </div>
      )}
    </td>
    <td className="py-3 px-2 text-sm text-gray-500"></td>
  </tr>
);

// Main Component
export default function Index() {
  // Vehicle Data
  const vehicleInfo = {
    year: 2017,
    make: "Land Rover",
    model: "Discovery Sport HSE",
    vin: "SALCR2BG2HH636143",
    mileage: "153,914mi",
    engine: "2.0L 4 Cyl Turbo",
    fuel: "Gas",
    transmission: "Auto",
    oil: "Premium Synthetic",
    lane: "Lane/Run",
    runNumber: "8/20",
    location: "Facilitation Manheim California",
    seller: "AUDI FLETCHER JONES",
    autoGrade: 3.5,
  };

  const announcements = [
    "O100K AS IS NO ARB"
  ];

  const highValueOptions = [
    "Back-up Camera", "Integrated Turn Signal Mirrors", "Power Liftgate", "Smart Device Integration",
    "Bluetooth Connection", "Keyless Start", "Power Passenger Seat", "Sun/Moonroof",
    "Climate Control", "Leather Seats", "Privacy Glass", "Tire Pressure Monitor",
    "Fog Lamps", "Multi-Zone Air Conditioning", "Rain Sensing Wipers",
    "Hands-Free Liftgate", "Panoramic Roof", "Rear Parking Aid",
    "HID Headlights", "Power Driver Seat", "Seat Memory"
  ];

  const exteriorDamage: DamageItem[] = [
    { description: "Windshield", condition: "Cracked", type: "Miscellaneous", image: "./damage-windshield.jpg", severity: "moderate" },
    { description: "Front Bumper Cover", condition: "Heavy Mult Scratches", type: "Minor Damages Conventional Repairs May Be Required", image: "./damage-front-bumper.jpg", severity: "minor" },
    { description: "LF Door", condition: "Mult Dents/No Paint Dmg", type: "Cosmetic Conventional Paint and Body Not Required", image: "./damage-lf-door.jpg", severity: "severe" },
    { description: "LF Wheel", condition: "Curb Rash", type: "Miscellaneous", image: "./damage-lf-wheel.jpg", severity: "severe" },
    { description: "LR Door", condition: "Dent/Paint Dmg", type: "Paint and Body Requires Conventional Repair", image: "./damage-lr-door.jpg", severity: "minor" },
    { description: "RR Wheel", condition: "Curb Rash", type: "Miscellaneous", image: "./damage-rr-wheel.jpg", severity: "severe" },
    { description: "RR Tire", condition: "Worn", type: "Miscellaneous", severity: "minor" },
    { description: "R Qtr Panel", condition: "Scratch Heavy", type: "Paint and Body Requires Conventional Repair", image: "./damage-r-qtr.jpg", severity: "severe" },
    { description: "RF Door", condition: "Heavy Mult Scratches", type: "Paint and Body Requires Conventional Repair", image: "./damage-rf-door.jpg", severity: "severe" },
    { description: "RF Fender Molding", condition: "Peeling", type: "Miscellaneous", image: "./damage-rf-fender.jpg", severity: "moderate" },
    { description: "RF Wheel", condition: "Curb Rash", type: "Miscellaneous", image: "./damage-rf-wheel.jpg", severity: "moderate" },
    { description: "RF Tire", condition: "Worn", type: "Miscellaneous", severity: "minor" },
  ];

  const topDamagePoints = [
    { x: 60, y: 25, severity: "moderate" }, // Windshield
    { x: 20, y: 45, severity: "severe" }, // LF Wheel
    { x: 20, y: 75, severity: "minor" }, // LF Door
    { x: 100, y: 45, severity: "moderate" }, // RF Wheel
    { x: 100, y: 125, severity: "severe" }, // RR area
    { x: 20, y: 125, severity: "minor" }, // LR Door
  ];

  const tires: TireInfo[] = [
    { position: "Left Front", brand: "Continental", depth: "4/32\"", size: "235/60R18" },
    { position: "Right Front", brand: "Continental", depth: "3/32\"", size: "235/60R18" },
    { position: "Left Rear", brand: "Continental", depth: "4/32\"", size: "235/60R18" },
    { position: "Right Rear", brand: "Continental", depth: "3/32\"", size: "235/60R18" },
    { position: "Spare", brand: "(Compact)", depth: "N/A", size: "" },
  ];

  const autoCheckData = {
    historicalEvents: 31,
    lastReportedDate: "01/16/2026",
    calculatedOwners: 1,
    lastReportedMileage: "153,914",
    calculatedAccidents: 0,
    titleAndProblemCheck: { status: "pass", text: "Vehicle checks out!" },
    odometerCheck: { status: "pass", text: "Vehicle checks out!" },
    useAndEventCheck: { status: "warning", text: "Vehicle Use or Event information available" },
    buybackProtection: { status: "pass", text: "Qualifies" },
  };

  const vehicleDetails = {
    exteriorColor: "Black",
    interiorColor: "Black",
    msrp: "--",
    titleState: "--",
    titleReceived: "--",
    receivedDate: "01/14/2026",
    inspectionLocation: "Manheim California",
    workOrder: "3725182",
    inServiceDate: "--",
    warranty: "*4 Years/50,000 MILES *Manheim is not responsible for voided warranties",
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-gray-500 text-lg font-normal">Condition Report</h1>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Vehicle Title */}
        <section className="bg-white rounded shadow-sm p-6">
          <h2 className="text-[#1a4b8c] text-2xl font-bold mb-1">
            {vehicleInfo.year} {vehicleInfo.make} {vehicleInfo.model}
          </h2>
          <p className="text-gray-600 text-sm mb-1">
            <span className="font-semibold">{vehicleInfo.vin}</span> • {vehicleInfo.mileage}
          </p>
          <p className="text-gray-500 text-sm mb-4">
            {vehicleInfo.engine} • {vehicleInfo.fuel} • {vehicleInfo.transmission} • {vehicleInfo.oil}
          </p>

          {/* Lane Info */}
          <div className="flex flex-wrap gap-x-8 text-sm text-gray-600 mb-6">
            <span><strong>{vehicleInfo.lane}</strong> {vehicleInfo.runNumber}</span>
            <span><strong>Facilitation</strong> {vehicleInfo.location.replace('Facilitation ', '')}</span>
            <span><strong>Seller</strong> {vehicleInfo.seller}</span>
          </div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Vehicle Image */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden">
              <img 
                src="./main-car-photo.jpg" 
                alt={`${vehicleInfo.year} ${vehicleInfo.make} ${vehicleInfo.model}`}
                className="w-full h-64 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect fill='%23e5e7eb' width='400' height='300'/%3E%3Ctext fill='%236b7280' font-family='system-ui' font-size='16' text-anchor='middle' x='200' y='150'%3EMain Vehicle Photo%3C/text%3E%3Ctext fill='%239ca3af' font-family='system-ui' font-size='12' text-anchor='middle' x='200' y='170'%3EPlace main-car-photo.jpg in public folder%3C/text%3E%3C/svg%3E";
                }}
              />
            </div>

            {/* Status Icons Grid */}
            <div className="grid grid-cols-5 gap-4 content-start">
              <AutoGradeBadge grade={vehicleInfo.autoGrade} />
              <StatusIcon icon={FileText} label="Condition Details" status="info" />
              <StatusIcon icon={ShieldCheck} label="No Structural Damage" status="pass" />
              <StatusIcon icon={Paintbrush} label="No Prior Paint" status="fail" />
              <div className="flex flex-col items-center gap-1">
                <div className="text-red-600"><Gauge size={28} /></div>
                <span className="text-xs text-gray-600">Tires</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[#1a4b8c] flex items-center justify-center">
                  <Check className="text-white" size={20} />
                </div>
                <span className="text-xs text-gray-600 mt-1">Clean</span>
              </div>
              <StatusIcon icon={Car} label="Drivable" status="pass" />
              <StatusIcon icon={Play} label="Starts" status="pass" />
              <StatusIcon icon={Wind} label="No Odor" status="pass" />
              <div className="flex flex-col items-center gap-1">
                <div className="text-green-600"><Key size={28} /></div>
                <span className="text-xs text-gray-600">Keys</span>
                <span className="text-xs font-bold">1</span>
                <span className="text-xs text-gray-600">Fobs</span>
                <span className="text-xs font-bold">0</span>
              </div>
            </div>
          </div>
        </section>

        {/* Announcements */}
        <section className="bg-white rounded shadow-sm p-6">
          <SectionHeader title="Announcements" />
          <ul className="list-disc list-inside text-sm text-gray-700">
            {announcements.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        {/* High Value Options */}
        <section className="bg-white rounded shadow-sm p-6">
          <SectionHeader title="High Value Options" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-1 text-sm text-gray-700">
            {highValueOptions.map((option, i) => (
              <div key={i} className="flex items-center gap-1">
                <span className="text-gray-400">•</span>
                <span>{option}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Condition Details */}
        <section className="bg-white rounded shadow-sm p-6">
          <SectionHeader title="Condition Details" />
          
          {/* Vehicle Diagrams */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="border border-gray-200 rounded p-4">
              <VehicleDiagram view="top" damagePoints={topDamagePoints} />
            </div>
            <div className="border border-gray-200 rounded p-4">
              <VehicleDiagram view="left" damagePoints={[
                { x: 60, y: 30, severity: "minor" },
                { x: 50, y: 55, severity: "severe" },
                { x: 100, y: 30, severity: "minor" },
              ]} />
            </div>
            <div className="border border-gray-200 rounded p-4">
              <VehicleDiagram view="right" damagePoints={[
                { x: 110, y: 30, severity: "severe" },
                { x: 150, y: 55, severity: "moderate" },
              ]} />
            </div>
          </div>

          {/* Severity Legend */}
          <div className="flex items-center justify-center gap-6 mb-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-gray-600">None</span>
              <span className="w-4 h-4 rounded-full bg-gray-500" />
              <span className="w-4 h-4 rounded-full bg-yellow-500" />
              <span className="w-4 h-4 rounded-full bg-orange-500" />
              <span className="w-4 h-4 rounded-full bg-red-600" />
              <span className="text-gray-600">Severe</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-gray-700" />
              <span className="text-gray-600">Structural Issue</span>
            </div>
          </div>

          {/* Exterior Damage Table */}
          <h3 className="text-gray-500 text-sm border-b border-gray-200 pb-1 mb-4">
            Exterior ({exteriorDamage.length})
          </h3>
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-600 border-b border-gray-200">
                <th className="py-2 px-2 font-medium">Description</th>
                <th className="py-2 px-2 font-medium">Condition</th>
                <th className="py-2 px-2 font-medium">Type</th>
                <th className="py-2 px-2 font-medium">Image</th>
                <th className="py-2 px-2 font-medium">Additional Info</th>
              </tr>
            </thead>
            <tbody>
              {exteriorDamage.map((item, i) => (
                <DamageRow key={i} item={item} />
              ))}
            </tbody>
          </table>

          {/* Interior Section */}
          <h3 className="text-gray-500 text-sm border-b border-gray-200 pb-1 mb-4 mt-8">
            Interior (0)
          </h3>
          <p className="text-sm text-gray-600 mb-6">No interior condition items were reported</p>

          {/* Structure Section */}
          <h3 className="text-gray-500 text-sm border-b border-gray-200 pb-1 mb-4">
            Structure (0)
          </h3>
          <p className="text-sm text-gray-600 mb-6">No structural condition items were reported</p>

          {/* Other Section */}
          <h3 className="text-gray-500 text-sm border-b border-gray-200 pb-1 mb-4">
            Other (0)
          </h3>
          <p className="text-sm text-gray-600">No other condition items were reported</p>
        </section>

        {/* Tires & Wheels */}
        <section className="bg-white rounded shadow-sm p-6">
          <SectionHeader title="Tires & Wheels" />
          <p className="text-sm text-gray-600 mb-4">
            <strong>Wheels</strong> Aluminum
          </p>
          
          <div className="flex flex-wrap items-center gap-8">
            {/* Car diagram with wheels */}
            <div className="relative shrink-0">
              <svg viewBox="0 0 120 80" className="w-32">
                <rect x="25" y="15" width="70" height="50" rx="8" fill="none" stroke="#333" strokeWidth="2" />
                <rect x="10" y="12" width="20" height="10" rx="2" fill="#FFD700" />
                <rect x="90" y="12" width="20" height="10" rx="2" fill="#D4A017" />
                <rect x="10" y="58" width="20" height="10" rx="2" fill="#FFD700" />
                <rect x="90" y="58" width="20" height="10" rx="2" fill="#D4A017" />
              </svg>
            </div>

            {/* Tire info grid */}
            <div className="grid grid-cols-5 gap-4 text-center flex-1">
              {tires.map((tire, index) => (
                <div key={index}>
                  <div className="text-xs font-semibold text-gray-700">{tire.position}</div>
                  <div className="text-xs text-gray-500">{tire.brand}</div>
                  <div className="text-xl font-bold text-gray-800">{tire.depth}</div>
                  <div className="text-xs text-gray-500">{tire.size}</div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex flex-col gap-1 text-xs">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-500" /> 6/32 +</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-yellow-500" /> 5/32 to 4/32</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500" /> &lt; 4/32</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-600" /> N/A</div>
            </div>
          </div>
        </section>

        {/* History - AutoCheck */}
        <section className="bg-white rounded shadow-sm p-6">
          <SectionHeader title="History" />
          
          <div className="flex items-start gap-8 flex-wrap">
            {/* AutoCheck Logo & Stats */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg font-bold text-[#1a4b8c]">AutoCheck</span>
                <span className="text-xs text-gray-500">®</span>
              </div>
              <div className="grid gap-2 text-sm">
                <div className="flex justify-between gap-8">
                  <span className="text-gray-600">No. of Historical Events</span>
                  <span className="font-semibold">{autoCheckData.historicalEvents}</span>
                </div>
                <div className="flex justify-between gap-8">
                  <span className="text-gray-600">Last Reported Event Date</span>
                  <span className="font-semibold">{autoCheckData.lastReportedDate}</span>
                </div>
                <div className="flex justify-between gap-8">
                  <span className="text-gray-600">Calculated Owners</span>
                  <span className="font-semibold">{autoCheckData.calculatedOwners}</span>
                </div>
                <div className="flex justify-between gap-8">
                  <span className="text-gray-600">Last Reported Mileage</span>
                  <span className="font-semibold">{autoCheckData.lastReportedMileage}</span>
                </div>
                <div className="flex justify-between gap-8">
                  <span className="text-gray-600">Calculated Accidents</span>
                  <span className="font-semibold">{autoCheckData.calculatedAccidents}</span>
                </div>
              </div>
            </div>

            {/* Check Items */}
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-3">
                <span className="text-gray-600 text-sm w-48">Title and Problem Check</span>
                <CircleCheck className="text-green-600" size={20} />
                <span className="text-sm text-gray-700">{autoCheckData.titleAndProblemCheck.text}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-600 text-sm w-48">Odometer Check</span>
                <CircleCheck className="text-green-600" size={20} />
                <span className="text-sm text-gray-700">{autoCheckData.odometerCheck.text}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-600 text-sm w-48">Use and Event Check</span>
                <CircleAlert className="text-yellow-500" size={20} />
                <span className="text-sm text-gray-700">{autoCheckData.useAndEventCheck.text}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-600 text-sm w-48">AutoCheck Buyback Protection</span>
                <CircleCheck className="text-green-600" size={20} />
                <span className="text-sm text-gray-700">{autoCheckData.buybackProtection.text}</span>
              </div>
            </div>
          </div>

          {/* CARFAX Link */}
          <div className="mt-6 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#1a4b8c]">CARFAX</span>
              <a 
                href="#" 
                className="text-[#1a4b8c] text-sm underline flex items-center gap-1 hover:text-blue-800"
              >
                View CARFAX <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* Details */}
        <section className="bg-white rounded shadow-sm p-6">
          <SectionHeader title="Details" />
          
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-4 text-sm">
            <div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">Exterior Color</span>
                <span className="font-medium">{vehicleDetails.exteriorColor}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">Interior Color</span>
                <span className="font-medium">{vehicleDetails.interiorColor}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">MSRP</span>
                <span className="font-medium">{vehicleDetails.msrp}</span>
              </div>
            </div>
            <div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">Title State</span>
                <span className="font-medium">{vehicleDetails.titleState}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">Title Received</span>
                <span className="font-medium">{vehicleDetails.titleReceived}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">Received Date</span>
                <span className="font-medium">{vehicleDetails.receivedDate}</span>
              </div>
            </div>
            <div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">Inspection Location</span>
                <span className="font-medium">{vehicleDetails.inspectionLocation}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">Work Order</span>
                <span className="font-medium">{vehicleDetails.workOrder}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-600">In Service Date</span>
                <span className="font-medium">{vehicleDetails.inServiceDate}</span>
              </div>
            </div>
            <div className="md:col-span-3">
              <div className="py-1">
                <span className="text-gray-600">Org Mfg Basic Warranty</span>
                <p className="text-xs text-gray-500 mt-1">{vehicleDetails.warranty}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Equipment */}
        <section className="bg-white rounded shadow-sm p-6">
          <SectionHeader title="Equipment" />
          
          <div className="space-y-4">
            <div>
              <h3 className="text-[#1a4b8c] font-medium text-sm mb-2">Manufacturer Info</h3>
            </div>
            <div>
              <h3 className="text-[#1a4b8c] font-medium text-sm mb-2">Manufacturer Package Information</h3>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-6 italic">
            Information set forth herein is based solely on information provided by the vehicle manufacturer at the time of manufacture and may not be accurate or complete. Manheim has not undertaken steps to confirm the accuracy of any such information, and any information disclosed herein is provided "as is".
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-8 py-4 px-6 text-center text-xs text-gray-500">
        Vehicle Condition Report • Generated {new Date().toLocaleDateString()}
      </footer>
    </div>
  );
}

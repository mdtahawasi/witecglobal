import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2, Globe, TrendingUp, Zap,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

import { fadeUp, staggerContainer, staggerItem, scaleIn } from "@/lib/animations";


interface SoftwareItem {
  name: string;
  category: string;
  marketShare: number;
  advantages: string[];
  uses: string;
}

const softwareData: SoftwareItem[] = [
  {
    name: "Autodesk Revit",
    category: "BIM Authoring",
    marketShare: 68,
    advantages: ["Industry-standard BIM platform", "Parametric family system", "Multi-discipline support", "Dynamo scripting integration"],
    uses: "Architectural, Structural, and MEP modeling across all LODs. Primary tool for design, documentation, and coordination.",
  },
  {
    name: "Navisworks",
    category: "Clash Detection",
    marketShare: 62,
    advantages: ["Automated clash detection", "4D timeline simulation", "Multi-format model aggregation", "Comprehensive reporting"],
    uses: "Model coordination, clash detection, interference checks, and construction sequencing across all disciplines.",
  },
  {
    name: "Tekla Structures",
    category: "Structural Detailing",
    marketShare: 45,
    advantages: ["Superior steel detailing", "Rebar modeling precision", "Fabrication-ready outputs", "IFC interoperability"],
    uses: "Structural steel and concrete detailing, shop drawings, bar bending schedules, and precast modeling.",
  },
  {
    name: "AutoCAD",
    category: "2D Drafting & Design",
    marketShare: 85,
    advantages: ["Universal drafting standard", "Extensive customization", "Industry-wide compatibility", "Lightweight & versatile"],
    uses: "2D drafting, construction documentation, annotation, detail drawings, and legacy project support.",
  },
  {
    name: "Civil 3D",
    category: "Civil Infrastructure",
    marketShare: 55,
    advantages: ["Dynamic corridor modeling", "Surface & grading tools", "Pipe network design", "Quantity takeoff automation"],
    uses: "Road design, site grading, drainage, utility networks, and infrastructure project development.",
  },
  {
    name: "Dynamo",
    category: "Visual Programming",
    marketShare: 40,
    advantages: ["Automates repetitive tasks", "Visual scripting interface", "Revit API access", "Custom workflow creation"],
    uses: "BIM automation, parametric design, data management, model auditing, and schedule generation.",
  },
  {
    name: "Solibri",
    category: "Model Checking & QA",
    marketShare: 35,
    advantages: ["Rule-based model checking", "Code compliance verification", "IFC quality assurance", "Deficiency reporting"],
    uses: "BIM quality assurance, code compliance checking, model validation, and information takeoff.",
  },
  {
    name: "BIM 360 / ACC",
    category: "Cloud Collaboration",
    marketShare: 52,
    advantages: ["Real-time cloud collaboration", "Document management", "Field management tools", "Issue tracking & RFIs"],
    uses: "Project data management, team collaboration, design review, field inspection, and document control.",
  },
  {
    name: "Enscape",
    category: "Real-Time Visualization",
    marketShare: 38,
    advantages: ["One-click rendering", "Real-time walkthrough", "VR support", "Direct Revit integration"],
    uses: "Real-time architectural visualization, client presentations, design reviews, and virtual reality experiences.",
  },
  {
    name: "Rhino + Grasshopper",
    category: "Parametric Design",
    marketShare: 30,
    advantages: ["Complex geometry handling", "Algorithmic design", "Extensive plugin ecosystem", "NURBS modeling precision"],
    uses: "Parametric facade design, complex geometry, computational design, form-finding, and environmental analysis.",
  },
  {
    name: "Synchro Pro",
    category: "4D Construction",
    marketShare: 28,
    advantages: ["Advanced 4D scheduling", "Resource management", "Progress tracking", "What-if scenario analysis"],
    uses: "4D construction simulation, schedule visualization, progress monitoring, and resource planning.",
  },
  {
    name: "Power BI",
    category: "Data Analytics",
    marketShare: 58,
    advantages: ["Interactive dashboards", "Real-time data insights", "Custom BIM reporting", "AI-powered analytics"],
    uses: "BIM data analytics, project dashboards, KPI tracking, cost analysis, and performance reporting.",
  },
  {
    name: "Lumion",
    category: "Architectural Rendering",
    marketShare: 32,
    advantages: ["Ultra-fast rendering", "Vast material library", "Cinematic animations", "Easy learning curve"],
    uses: "Photorealistic renders, fly-through animations, design presentations, and marketing visualizations.",
  },
  {
    name: "ETABS / SAP2000",
    category: "Structural Analysis",
    marketShare: 48,
    advantages: ["Advanced finite element analysis", "Seismic design", "Code-based design checks", "BIM integration"],
    uses: "Structural analysis, seismic design, load calculations, and structural design optimization.",
  },
  {
    name: "Bentley MicroStation",
    category: "Infrastructure Design",
    marketShare: 22,
    advantages: ["Large-scale infrastructure", "Multi-discipline platform", "Interoperability focus", "Advanced visualization"],
    uses: "Infrastructure BIM, transportation, utilities, and large-scale civil engineering projects.",
  },
  {
    name: "SketchUp",
    category: "Conceptual Design",
    marketShare: 42,
    advantages: ["Intuitive 3D modeling", "Rapid conceptualization", "Extensive 3D warehouse", "Plugin-rich ecosystem"],
    uses: "Concept design, massing studies, early-stage presentations, and schematic space planning.",
  },
];

export default function SoftwareShowcase() {
  return (
    <section className="section-padding">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading
          label="Technology Stack"
          title="Software We Master"
          description="Industry-leading platforms with deep expertise — delivering precision, speed, and quality across every BIM discipline."
        />

        {/* Summary stats */}
        <motion.div {...scaleIn} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
          {[
            { icon: Globe, label: "Software Platforms", value: "16+" },
            { icon: TrendingUp, label: "Certified Experts", value: "2–10" },
            { icon: Zap, label: "Automated Workflows", value: "50+" },
            { icon: CheckCircle2, label: "Plugin Integrations", value: "100+" },
          ].map((s, i) => (
            <div key={i} className="glass rounded-xl p-4 text-center">
              <s.icon size={20} className="text-primary mx-auto mb-2" />
              <p className="text-xl font-display font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Software grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {softwareData.map((sw, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="glass rounded-xl p-5 md:p-6 hover:border-primary/30 transition-all duration-500 group"
            >
              <div className="flex items-start gap-4">
                {/* Initials */}
                <div className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center shrink-0 overflow-hidden p-2">
                  <span aria-hidden="true" className="text-primary font-bold text-lg text-center leading-none">
                    {sw.name.match(/[A-Za-z0-9]+/g)?.slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase()}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <h3 className="font-display font-semibold text-foreground text-base leading-tight">{sw.name}</h3>
                      <span className="text-xs text-primary font-medium">{sw.category}</span>
                    </div>
                  </div>

                  {/* Market share */}
                  <div className="mt-2 mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] text-muted-foreground">Global Market Leadership</span>
                      <span className="text-xs font-bold text-primary">{sw.marketShare}%</span>
                    </div>
                    <Progress value={sw.marketShare} className="h-1.5 bg-muted" />
                  </div>

                  {/* Uses */}
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">{sw.uses}</p>

                  {/* Advantages */}
                  <div className="grid grid-cols-2 gap-1.5">
                    {sw.advantages.map((adv, ai) => (
                      <span key={ai} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <CheckCircle2 size={11} className="text-primary shrink-0" />
                        {adv}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

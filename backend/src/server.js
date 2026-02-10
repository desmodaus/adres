import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const catalog = {
  ar: {
    items: [
      { id: "a1", title: "AR гаджет", boost: 1.1 },
      { id: "a2", title: "AR аксессуар", boost: 1.3 },
      { id: "a3", title: "AR коллекция", boost: 0.9 }
    ],
    cities: [
      { id: "ac1", title: "AR мегаполис", boost: 1.2 },
      { id: "ac2", title: "AR набережная", boost: 1.0 },
      { id: "ac3", title: "AR район", boost: 0.8 }
    ],
    landscapes: [
      { id: "al1", title: "AR лес", boost: 1.3 },
      { id: "al2", title: "AR пустыня", boost: 1.1 },
      { id: "al3", title: "AR горы", boost: 0.95 }
    ]
  },
  vr: {
    items: [
      { id: "v1", title: "VR гарнитура", boost: 1.4 },
      { id: "v2", title: "VR симулятор", boost: 1.2 },
      { id: "v3", title: "VR артефакт", boost: 1.0 }
    ],
    cities: [
      { id: "vc1", title: "VR столица", boost: 1.5 },
      { id: "vc2", title: "VR квартал", boost: 1.1 },
      { id: "vc3", title: "VR метро", boost: 0.9 }
    ],
    landscapes: [
      { id: "vl1", title: "VR архипелаг", boost: 1.35 },
      { id: "vl2", title: "VR каньон", boost: 1.15 },
      { id: "vl3", title: "VR плато", boost: 0.95 }
    ]
  }
};

const appointments = [];

app.post("/api/appointments", (req, res) => {
  const { name, phone, email = "", message = "" } = req.body || {};

  if (!name || !phone) {
    res.status(400).json({ error: "name and phone are required" });
    return;
  }

  const appointment = {
    id: `app_${Date.now()}`,
    name: String(name).trim(),
    phone: String(phone).trim(),
    email: String(email).trim(),
    message: String(message).trim(),
    createdAt: new Date().toISOString()
  };

  appointments.push(appointment);
  res.status(201).json({ status: "ok", appointment });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/content", (req, res) => {
  const mode = (req.query.mode || "ar").toString().toLowerCase();
  const category = (req.query.category || "items").toString().toLowerCase();
  const safeMode = mode === "vr" ? "vr" : "ar";
  const safeCategory = ["items", "cities", "landscapes"].includes(category)
    ? category
    : "items";

  const items = catalog[safeMode][safeCategory];
  res.json({ mode: safeMode, category: safeCategory, items });
});

app.listen(port, () => {
  console.log(`API server running on port ${port}`);
});

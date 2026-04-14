const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const PAPPERS_API_KEY = "05e159d827f17f48991c4476720909589a3b18c9eb70bac3".trim(); // ⚠️ mets ta vraie clé ici

// 🔹 Action MCP
app.post("/get_company", async (req, res) => {
  try {
    const { siren } = req.body;

    if (!siren) {
      return res.status(400).json({ error: "Missing siren" });
    }

    const response = await axios.get(
	  "https://api.pappers.fr/v2/entreprise",
	  {
		params: {
		  siren: "552100554",
		  api_token: PAPPERS_API_KEY,
		},
	  }
	);

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: "Pappers API error",
      details: error.message,
    });
  }
});


// 👉 AJOUTE ICI
app.get("/test", async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.pappers.fr/v2/entreprise?siren=552100554&api_token=05e159d827f17f48991c4476720909589a3b18c9eb70bac3"
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

// 🔹 Manifest MCP (CRUCIAL)
app.get("/.well-known/mcp", (req, res) => {
  res.json({
    name: "pappers-mcp",
    version: "1.0.0",
    actions: [
      {
        name: "get_company",
        description: "Retrieve company data from Pappers",
        parameters: {
          type: "object",
          properties: {
            siren: { type: "string" },
          },
          required: ["siren"],
        },
      },
    ],
  });
});

app.listen(3000, () => {
  console.log("MCP server running on port 3000");
});
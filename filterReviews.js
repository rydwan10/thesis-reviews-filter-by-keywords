const fs = require("fs");
const path = require("path");


const INPUT_DIR = path.join(__dirname, "unfiltered");
const OUTPUT_DIR = path.join(__dirname, "filtered");

if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR);
}

const wheelchairKeywords = [
    "wheelchair",
    "wheelchairs",
    "wheel chair",
    "wheel chairs",
    "kursi roda",
    "ramp",
    "ramps",
    "tanjakan",
    "lift",
    "elevator",
    "step-free",
    "step free",
    "flat entrance",
    "pintu lebar",
    "wide door",
    "akses kursi roda",
    "akses difabel",
    "akses disabled",
    "akses lift",
    "akses elevator",
    "akses wheel chair",
    "akses wheel chairs",
    "ramah difabel",
    "ramah disabilitas",
    "ramah kursi roda",
    "wheelchair friendly",
    "stroller",
    "jalan rata",
    "strollers"
];


function containsWheelchairWords(text) {
    if (!text) return false;
    const lower = text.toLowerCase();
    return wheelchairKeywords.some(keyword => lower.includes(keyword));
}


fs.readdir(INPUT_DIR, (err, files) => {
    if (err) {
        console.error("Error reading directory:", err);
        return;
    }

    const jsonFiles = files.filter(f => f.endsWith(".json"));

    jsonFiles.forEach(fileName => {
        const filePath = path.join(INPUT_DIR, fileName);
        const rawContent = fs.readFileSync(filePath, "utf-8");

        let data;
        try {
            data = JSON.parse(rawContent);
        } catch (e) {
            console.error("JSON parse error in file:", fileName);
            return;
        }


        const filtered = data.filter(item => {
            const reviewText = item?.review?.text || "";
            return containsWheelchairWords(reviewText);
        });

        const outputPath = path.join(OUTPUT_DIR, `filtered_${fileName}`);

        fs.writeFileSync(outputPath, JSON.stringify(filtered, null, 2));
        console.log(`Processed: ${fileName} → filtered_${fileName} (${filtered.length} results)`);
    });

    console.log("Done!");
});

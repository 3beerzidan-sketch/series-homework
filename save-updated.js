import { writeFileSync} from "fs";
import { loadData } from "./load.js";
import { addSeason} from "./series-service.js";

const data = loadData();
const season ={
    number:1,
    episodes: [{id:801,title: "First Contact", rating: 8.0, duration:44}],
};

const updatedSeries= addSeason(data.series,5,season);
const output={
    platform: data.platform,
    series: updatedSeries,
};

writeFileSync("seriece-updated.json", JSON.stringify(output,null,2));
export const getEpisodeTitle= (show, seasonIndex) =>
    show.seasons[seasonIndex].episodes[episodeIndex].title;

export const getLastSeasonNumber= show =>
    show.seasons.length ===0? 0: show.seasons[show.seasons.length -1].number;

export const getNextSeasonYear= show =>
    Show.nextSeason? show.nextSeason.year: "No annoucement";

getById(series, 4).title;   // "The Last Library"
getById(series, 99);        // undefined
getSeasonsCount(series);
// [
//   { title: "Haifa Nights", seasons: 2 },
//   { title: "Space Kitchen", seasons: 1 },
//   { title: "Code Red", seasons: 3 },
//   { title: "The Last Library", seasons: 1 },
//   { title: "Desert Signal", seasons: 0 }
// ]
hasTopEpisode(codeRed, 9);        // true  (Zero Day — 9.3)
hasTopEpisode(spaceKitchen, 9);   // false
hasTopEpisode(desert, 9);         // false
getCreatorsFrom(series, "Israel");   // [ "Maya Levi", "Noam Shalev" ]
getCreatorsFrom(series, "France");   // []
sortByStartYear(series).map(show => show.startYear);
// [ 2019, 2020, 2021, 2023, 2027 ]
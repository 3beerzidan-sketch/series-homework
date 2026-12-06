export const getDramas = series => 
  series.filter(show => show.genre === "Drama");

export const getEpisodeById = (show, id) =>{
  const targetId = Number(id);
  for (const season of show.seasons){
    const found= season.episodes.find( episode=> episode.id === targetId);
  if (found) return found;
}
return undefined;
};

export const addEpisodeToFirstSeason = (show, episode) => {
  const firstSeason = show.seasons[0];
  firstSeason.episodes.push(episode);
  return { ...show };
};
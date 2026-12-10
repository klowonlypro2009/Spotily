const tracks = [
  {title:"Afterglow",artist:"Spotily Sessions",tag:"CHILL",art:"art-four"},
  {title:"Blue Skies",artist:"Weekend Mix",tag:"POP",art:"art-five"},
  {title:"Slow Motion",artist:"Late Night Radio",tag:"FOCUS",art:"art-six"},
  {title:"Midnight City",artist:"Dreamy electronic",tag:"NIGHT",art:"art-one"},
  {title:"Golden Hour",artist:"Easy listening",tag:"SUNSET",art:"art-two"},
  {title:"Ocean Eyes",artist:"Soft and calm",tag:"CALM",art:"art-three"}
];
let currentTrack = null;
let isPlaying = false;
const liked = new Set();
const $ = (id) => document.getElementById(id);

function chooseTrack(title){
  currentTrack = tracks.find(track => track.title === title) || {title,artist:"Spotily demo",tag:"DEMO",art:"art-one"};
  $("now-title").textContent = currentTrack.title;
  $("now-subtitle").textContent = currentTrack.artist;
  $("player-art").className = "mini-art " + currentTrack.art;
  isPlaying = true;
  $("play-btn").textContent = "Ⅱ";
  $("play-btn").setAttribute("aria-label","Pause");
}
function renderTracks(items, targetId){
  const target = $(targetId);
  if(!items.length){target.innerHTML='<p class="empty-state">No tracks found.</p>';return;}
  target.innerHTML = items.map(track => '<div class="track-row"><span class="track-art '+track.art+'">♫</span><span class="track-info"><b>'+track.title+'</b><small>'+track.artist+'</small></span><button class="like-btn" data-like="'+track.title+'" aria-label="Like '+track.title+'">'+(liked.has(track.title)?"♥":"♡")+'</button><button class="play-track" data-play="'+track.title+'" aria-label="Play '+track.title+'">▶</button></div>').join("");
}
function updateLiked(){
  const items = tracks.filter(track => liked.has(track.title));
  renderTracks(items,"liked-list");
  renderTracks(items,"library-list");
}
document.addEventListener("click", event => {
  const play = event.target.closest("[data-play]");
  if(play) chooseTrack(play.dataset.play);
  const like = event.target.closest("[data-like]");
  if(like){const title=like.dataset.like;liked.has(title)?liked.delete(title):liked.add(title);updateLiked();if($("search-input").value.trim())searchTracks($("search-input").value);}
});
document.querySelectorAll(".nav-link[data-view]").forEach(button => button.addEventListener("click",()=>{
  document.querySelectorAll(".nav-link").forEach(item=>item.classList.remove("active"));
  button.classList.add("active");
  document.querySelectorAll(".page-view").forEach(view=>view.classList.add("hidden"));
  $(button.dataset.view+"-view").classList.remove("hidden");
}));
$("play-btn").addEventListener("click",()=>{
  if(!currentTrack){chooseTrack(tracks[0].title);return;}
  isPlaying=!isPlaying;
  $("play-btn").textContent=isPlaying?"Ⅱ":"▶";
  $("play-btn").setAttribute("aria-label",isPlaying?"Pause":"Play");
});
$("prev-btn").addEventListener("click",()=>stepTrack(-1));
$("next-btn").addEventListener("click",()=>stepTrack(1));
function stepTrack(direction){const index=tracks.findIndex(track=>currentTrack&&track.title===currentTrack.title);chooseTrack(tracks[(index+direction+tracks.length)%tracks.length].title);}
function searchTracks(query){const q=query.toLowerCase();renderTracks(tracks.filter(track=>(track.title+" "+track.artist+" "+track.tag).toLowerCase().includes(q)),"search-results");}
$("search-input").addEventListener("input",event=>searchTracks(event.target.value));
renderTracks(tracks.slice(0,3),"search-results");
updateLiked();
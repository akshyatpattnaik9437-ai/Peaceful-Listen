const API_KEY = "AIzaSyD1TwMhZs5aSR9SR6F7TXpoYWhuaWi_Z9Y";

let player;
let playlist = [];
let currentIndex = 0;

function onYouTubeIframeAPIReady() {
player = new YT.Player('player', {
height:'450',
width:'100%',
videoId:''
});
}

async function searchMusic(){

const query =
document.getElementById("searchInput").value;

const url =
`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=20&q=${encodeURIComponent(query)}&key=${API_KEY}`;

const res = await fetch(url);
const data = await res.json();

const results =
document.getElementById("results");

results.innerHTML = "";

playlist = [];

data.items.forEach(item=>{

const id = item.id.videoId;

playlist.push(id);

const div =
document.createElement("div");

div.className = "result";

div.innerHTML =
`${item.snippet.title}`;

div.onclick = ()=>{
currentIndex =
playlist.indexOf(id);

playVideo(id);
};

results.appendChild(div);

});

}

function playVideo(id){
player.loadVideoById(id);
}

function nextSong(){

if(currentIndex < playlist.length-1){

currentIndex++;

playVideo(
playlist[currentIndex]
);

}
}

function previousSong(){

if(currentIndex > 0){

currentIndex--;

playVideo(
playlist[currentIndex]
);

}
}

function savePlaylist(){

localStorage.setItem(
"playlist",
JSON.stringify(playlist)
);

alert("Playlist Saved");
}
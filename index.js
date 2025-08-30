const keepAlive = require("./server")
const dotenv = require('dotenv');
const TOKEN = (process.env.TOKEN);
const { Client } = require('discord.js-selfbot-v11')
let rpcGenerator = require("discordrpcgenerator")
const client = new Client();

let CLIENT_ID = "MASUKIN CLIENT ID DISINI"
let IMAGE = "MASUKIN KEY IMAGE DI DISCORD DEV DISINI"
let SONG = "TEXT 1 ATAS"
let ARTIST = "TEXT 2 BAWAH"

client.on("ready", () => {
  rpcGenerator.getRpcImage(CLIENT_ID, IMAGE)
    .then(image => {
      let presence = rpcGenerator.createSpotifyRpc(client)
        .setApplicationId(CLIENT_ID)
        .setAssetsLargeImage(image.id)
        .setDetails(SONG)
        .setState(ARTIST)
        .setStartTimestamp(Date.now())
      client.user.setPresence(presence.toDiscord())
    }).catch(console.error)
  console.log(`${client.user.username} Successfully Logged in!`)
})

keepAlive()
client.login(TOKEN);

//CREATED BY Sory for tag
///RECODE BY CEBI#7530
//© JavaScript, Node.Js, Replit.co
// Script Premium Plus +
// masukan TOKEN di secrets
import {DatabaseSync} from 'node:sqlite'



const ips = ["10.0.0.1", "10.0.0.2", "10.0.0.3", "10.0.0.4", "10.0.0.5", "10.0.0.6", "10.0.0.7", "10.0.0.8", "10.0.0.9", "10.0.0.10"];
const threats = ["Brute-force", "DOS", "Server-Degradation"];

function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

let db = new DatabaseSync('./anomalies.db',{timeout:2000});
db.exec('CREATE TABLE IF NOT EXISTS anomalies(id INTEGER PRIMARY KEY AUTOINCREMENT, timestamp TEXT DEFAULT CURRENT_TIMESTAMP, ip TEXT NOT NULL, threat TEXT NOT NULL, count INTEGER NOT NULL);')
const insert = db.prepare('INSERT INTO anomalies (ip, threat, count) VALUES (?, ?, ?)')
setInterval(()=> {

    insert.run(getRandom(ips), getRandom(threats), Math.ceil(Math.random()*100));
    insert.run(getRandom(ips), getRandom(threats), Math.ceil(Math.random()*100));
    insert.run(getRandom(ips), getRandom(threats), Math.ceil(Math.random()*100));
    insert.run(getRandom(ips), getRandom(threats), Math.ceil(Math.random()*100));

},2000)
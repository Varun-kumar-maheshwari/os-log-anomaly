import { DatabaseSync } from 'node:sqlite'
import Table from 'cli-table3'
export function renderDashboard(anomalies) {
    const table = new Table({
        head: ['Timestamp', 'Target IP', 'Threat Detected', 'Occurrences'],
        style: { head: ['cyan'] } 
    });

    anomalies.forEach(anomaly => {
        table.push([anomaly.timestamp, anomaly.ip, anomaly.threat, anomaly.count]);
    });

    console.clear();
    console.log("=== REAL-TIME LOG ANOMALY DETECTOR ===");
    console.log(table.toString());
}

export function fetchAnomaliesFromDatabase() {
    // return [
    //     { timestamp: new Date().toISOString(), ip: "10.0.0.3", threat: "Brute-force (Login)", count: 15 },
    //     { timestamp: new Date().toISOString(), ip: "10.0.0.8", threat: "DDoS Attempt", count: 120 },
    //     { timestamp: new Date().toISOString(), ip: "10.0.0.5", threat: "Path Traversal", count: 4 }
    // ];
    let db = null;
    try {
        db = new DatabaseSync('./anomalies.db', { readOnly: true, timeout: 2000 });
        const stmt = db.prepare('SELECT timestamp, ip, threat, count FROM anomalies ORDER BY id DESC LIMIT 10');
        const rows = stmt.all();
        return rows;
    } catch (error) {
        // return [
        // { timestamp: new Date().toISOString(), ip: "10.0.0.3", threat: "Brute-force (Login)", count: 15 },
        // { timestamp: new Date().toISOString(), ip: "10.0.0.8", threat: "DDoS Attempt", count: 120 },
        // { timestamp: new Date().toISOString(), ip: "10.0.0.5", threat: "Path Traversal", count: 4 }
        // ];     
        return []
    } finally{
        if(db!=null){
            db.close();
        }
    }
}

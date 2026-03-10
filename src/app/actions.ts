"use server"

import db from '@/lib/db';

export async function saveSession(session: any) {
    try {
        const { id, date, name, industry, strategy, healthScore, size, stage, region, revenueRange, fundingStatus, goals } = session;
        console.log('INITIATING SAVE:', id, name);

        const insertSession = db.prepare(`
            INSERT OR REPLACE INTO sessions (id, date, name, industry, size, stage, healthScore, region, revenueRange, fundingStatus, goals)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        const insertPoint = db.prepare(`
            INSERT INTO strategy_points (session_id, title, desc, category)
            VALUES (?, ?, ?, ?)
        `);

        const transaction = db.transaction((data: any) => {
            insertSession.run(
                data.id, data.date, data.name, data.industry, data.size, data.stage,
                data.healthScore, data.region, data.revenueRange, data.fundingStatus, data.goals
            );

            // Clear existing points if rewriting session
            db.prepare('DELETE FROM strategy_points WHERE session_id = ?').run(data.id);

            for (const point of data.strategy) {
                insertPoint.run(data.id, point.title, point.desc, point.category);
            }
        });

        transaction({ id, date, name, industry, strategy, healthScore, size, stage, region, revenueRange, fundingStatus, goals });
        console.log('SAVE COMPLETED successfully');
        return { success: true };
    } catch (error: any) {
        console.error('CRITICAL SAVE FAILURE:', error.message);
        console.error('FULL ERROR:', error);
        throw new Error(`Persistence Error: ${error.message}`);
    }
}

export async function getHistory() {
    try {
        console.log('FETCHING HISTORY...');
        const sessions = db.prepare('SELECT * FROM sessions ORDER BY id DESC').all();
        const history = sessions.map((s: any) => {
            const strategy = db.prepare('SELECT title, desc, category FROM strategy_points WHERE session_id = ?').all(s.id);
            return { ...s, strategy };
        });
        console.log(`FETCHED ${history.length} SESSIONS`);
        return history;
    } catch (error: any) {
        console.error('HISTORY FETCH FAILURE:', error.message);
        return [];
    }
}

export async function deleteSession(id: string) {
    try {
        console.log('DELETING SESSION:', id);
        db.prepare('DELETE FROM sessions WHERE id = ?').run(id);
        return { success: true };
    } catch (error: any) {
        console.error('DELETE FAILURE:', error.message);
        return { success: false, error: error.message };
    }
}

import { createConnection } from '@configs/dbConnect'

export async function POST(req) {
    try {
        const reqBody = await req.json();
        const { id, is_active } = reqBody;

        const db = await createConnection();

        const sql = `UPDATE hr_quarters SET is_active = ? WHERE quater_id = ?`;
        const values = [is_active, id];

        const [result] = await db.query(sql, values);

        if (result.affectedRows > 0) {
            return new Response(JSON.stringify({
                message: 'Quarter status updated successfully',
                success: true,
                status: 200
            }), { status: 200 });
        } else {
            return new Response(JSON.stringify({
                message: 'Unable to update quarter status',
                success: false,
                status: 400
            }), { status: 400 });
        }
    } catch (error) {
        console.error('Error while updating quarter status:', error);
        return new Response(JSON.stringify({
            message: error.code,
            success: false,
            status: error.errno || 500,
            error: error.message
        }), { status: error.errno || 500 });
    }
}
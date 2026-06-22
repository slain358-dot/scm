function createUserRepository(db) {
  function findByEmail(email) {
    return db.prepare("SELECT * FROM users WHERE LOWER(email) = LOWER(?)").get(email) || null;
  }

  function findById(id) {
    return db.prepare("SELECT * FROM users WHERE id = ?").get(id) || null;
  }

  function create(user) {
    db.prepare(`
      INSERT INTO users (id, name, email, role, group_name, linked_student_id, password_hash, created_at, is_active)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      user.id,
      user.name,
      user.email,
      user.role,
      user.group_name,
      user.linked_student_id,
      user.password_hash,
      user.created_at,
      user.is_active ? 1 : 0
    );
  }

  function updateLinkedStudentId(id, linkedStudentId) {
    db.prepare("UPDATE users SET linked_student_id = ? WHERE id = ?").run(linkedStudentId, id);
  }

  function findByLinkedStudentId(linkedStudentId) {
    return db.prepare("SELECT * FROM users WHERE linked_student_id = ?").all(linkedStudentId);
  }

  function findByEmails(emails = []) {
    const normalizedEmails = [...new Set(
      emails.map((email) => String(email || "").trim().toLowerCase()).filter(Boolean)
    )];
    if (!normalizedEmails.length) {
      return [];
    }
    const placeholders = normalizedEmails.map(() => "?").join(", ");
    return db.prepare(`SELECT * FROM users WHERE LOWER(email) IN (${placeholders})`).all(...normalizedEmails);
  }

  function update(user) {
    db.prepare(`
      UPDATE users
      SET name = ?, email = ?, role = ?, group_name = ?, linked_student_id = ?,
          password_hash = ?, created_at = ?, is_active = ?
      WHERE id = ?
    `).run(
      user.name,
      user.email,
      user.role,
      user.group_name,
      user.linked_student_id,
      user.password_hash,
      user.created_at,
      user.is_active ? 1 : 0,
      user.id
    );
  }

  function deleteByIds(ids = []) {
    const normalizedIds = [...new Set(ids.map((id) => String(id || "").trim()).filter(Boolean))];
    if (!normalizedIds.length) {
      return 0;
    }
    const placeholders = normalizedIds.map(() => "?").join(", ");
    const result = db.prepare(`DELETE FROM users WHERE id IN (${placeholders})`).run(...normalizedIds);
    return Number(result.changes || 0);
  }

  function getAllRaw() {
    return db.prepare(`
      SELECT id, name, email, role, group_name, linked_student_id, password_hash, created_at, is_active
      FROM users
      ORDER BY created_at DESC
    `).all();
  }

  function toSafeUser(row) {
    return {
      id: row.id,
      name: row.name,
      email: row.email,
      role: row.role,
      group: row.group_name,
      linkedStudentId: row.linked_student_id,
      createdAt: row.created_at,
      isActive: Boolean(row.is_active),
    };
  }

  function getAll() {
    return getAllRaw().map(toSafeUser);
  }

  return {
    create,
    deleteByIds,
    findByEmail,
    findByEmails,
    findById,
    findByLinkedStudentId,
    getAll,
    getAllRaw,
    toSafeUser,
    update,
    updateLinkedStudentId,
  };
}

module.exports = { createUserRepository };

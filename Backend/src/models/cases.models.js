import { pool } from "../db.js";

export const getAllCases = () => {
  return pool.query('SELECT * FROM cases');
};

export const getCaseById = (id) => {
  return pool.query(
    "SELECT * FROM cases WHERE id = $1",
    [id]
  );
};

export const createCase = ({
  victim,
  scene,
  cause_of_death,
  peculiar_element,
  time_of_death_from,
  time_of_death_to
}) => {
  const query = `
    INSERT INTO cases
      (victim, scene, cause_of_death, peculiar_element, time_of_death_from, time_of_death_to)
    VALUES
      ($1, $2, $3, $4, $5, $6);
  `;
  return pool.query(query, [
    victim,
    scene,
    cause_of_death,
    peculiar_element,
    time_of_death_from,
    time_of_death_to
  ]);
};

export const deleteCaseById = (id) => {
  return pool.query(
    "DELETE FROM cases WHERE id = $1 RETURNING *",
    [id]
  );
};

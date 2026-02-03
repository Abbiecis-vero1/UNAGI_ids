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

export const getCasesByLevelId = (levelId) => {
  return pool.query(
    "SELECT * FROM cases WHERE level_id = $1",
    [levelId]
  );
};

export const createCase = ({
  level_id, 
  puzzle_code, 
  victim,
  scene,
  cause_of_death,
  peculiar_element,
  time_of_death_from,
  time_of_death_to,
  pista_puzzle
}) => {
  if (!level_id || !puzzle_code || !victim || !scene || !cause_of_death || !peculiar_element || !time_of_death_from || !time_of_death_to || !pista_puzzle) {
    throw new Error("Todos los campos son obligatorios");
  }
  if (time_of_death_from > time_of_death_to) {
    throw new Error("La hora de inicio debe ser menor a la hora de final");
  }
  const query = `
    INSERT INTO cases
      (level_id, puzzle_code, victim, scene, cause_of_death, peculiar_element, time_of_death_from, time_of_death_to, pista_puzzle)
    VALUES
      ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *;
  `;
  return pool.query(query, [
    level_id, 
    puzzle_code, 
    victim,
    scene,
    cause_of_death,
    peculiar_element,
    time_of_death_from,
    time_of_death_to,
    pista_puzzle
  ]);
};

export const deleteCaseById = (id) => {
  return pool.query(
    "DELETE FROM cases WHERE id = $1 RETURNING *",
    [id]
  );
};

export const updateCaseById = (
  id,
  {
    level_id, 
    puzzle_code, 
    victim,
    scene,
    cause_of_death,
    peculiar_element,
    time_of_death_from,
    time_of_death_to,
    pista_puzzle
  }
) => {
    if (!level_id || !puzzle_code || !victim || !scene || !cause_of_death || !peculiar_element || !time_of_death_from || !time_of_death_to || !pista_puzzle) {
    throw new Error("Todos los campos son obligatorios");
  }
    if (time_of_death_from > time_of_death_to) {
    throw new Error("La hora de inicio debe ser menor a la hora de final");
   }
  const query = `
    UPDATE cases
    SET
      level_id = $1,
      puzzle_code = $2,
      victim = $3,
      scene = $4,
      cause_of_death = $5,
      peculiar_element = $6,
      time_of_death_from = $7,
      time_of_death_to = $8,
      pista_puzzle = $9
    WHERE id = $10
    RETURNING *;
  `;

  return pool.query(query, [
    level_id,
    puzzle_code,
    victim,
    scene,
    cause_of_death,
    peculiar_element,
    time_of_death_from,
    time_of_death_to,
    pista_puzzle,
    id
  ]);
};

export const getOneCaseByLevel = (levelId) => {
  return pool.query(
    "SELECT * FROM cases WHERE level_id = $1 LIMIT 1",
    [levelId]
  );
};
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
  if (!victim || !scene || !cause_of_death || !peculiar_element || !time_of_death_from || !time_of_death_to) {
    throw new Error("Todos los campos son obligatorios");
  }
  if (time_of_death_from > time_of_death_to) {
    throw new Error("La hora de inicio debe ser menor a la hora de final");
  }
  const query = `
    INSERT INTO cases
      (victim, scene, cause_of_death, peculiar_element, time_of_death_from, time_of_death_to)
    VALUES
      ($1, $2, $3, $4, $5, $6)
      RETURNING *;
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

export const updateCaseById = (
  id,
  {
    victim,
    scene,
    cause_of_death,
    peculiar_element,
    time_of_death_from,
    time_of_death_to
  }
) => {
    if (!victim || !scene || !cause_of_death || !peculiar_element || !time_of_death_from || !time_of_death_to) {
    throw new Error("Todos los campos son obligatorios");
  }
    if (time_of_death_from > time_of_death_to) {
    throw new Error("La hora de inicio debe ser menor a la hora de final");
   }
  const query = `
    UPDATE cases
    SET
      victim = $1,
      scene = $2,
      cause_of_death = $3,
      peculiar_element = $4,
      time_of_death_from = $5,
      time_of_death_to = $6
    WHERE id = $7
    RETURNING *;
  `;

  return pool.query(query, [
    victim,
    scene,
    cause_of_death,
    peculiar_element,
    time_of_death_from,
    time_of_death_to,
    id
  ]);
};
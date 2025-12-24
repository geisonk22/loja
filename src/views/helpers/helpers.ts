import { Tec } from "./helpersTypes";

export function listTecnologies(tecn: Tec[]) {
  return `<ul>${tecn.map((t) => `<li>${t.name} - ${t.type}</li>`).join("")}</ul>`;
}

export default { listTecnologies };

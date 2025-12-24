import { Request, Response } from "express";

const index = (req: Request, res: Response) => {
  res.render("main/index");
};
const hb1 = (req: Request, res: Response) => {
  res.render("main/hb1", {
    mensagem: "Você é capaz de tudo, se lutar pelos seus objetivos!",
  });
};

const hb2 = (req: Request, res: Response) => {
  res.render("main/hb2", {
    poweredByNodejs: true,
  });
};

const hb3 = (req: Request, res: Response) => {
  const teacher = [
    { nome: "Davi Fernandes", sala: 1228 },
    { nome: "Alexandre Pasito", sala: 1021 },
    { nome: "Moises Carvalho", sala: 1224 },
    { nome: "Ana Carolina", sala: 3412 },
  ];
  res.render("main/hb3", {
    teacher,
  });
};

const hb4 = (req: Request, res: Response) => {
  const Tecnologies = [
    { name: "Express", type: "Framework", poweredByNodejs: true },
    { name: "Laravel", type: "Framework", poweredByNodejs: false },
    { name: "React", type: "Library", poweredByNodejs: true },
    { name: "Handlebars", type: "Engine View", poweredByNodejs: true },
    { name: "Django", type: "Framework", poweredByNodejs: false },
    { name: "Docker", type: "Virtualization", poweredByNodejs: false },
    { name: "Sequelize", type: "ORM tool", poweredByNodejs: true },
  ];
  res.render("main/hb4", {
    Tecnologies,
  });
};

const about = (req: Request, res: Response) => {
  res.render("main/about");
};

export default { index, hb1, hb2, hb3, hb4, about };

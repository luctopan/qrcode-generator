import chalk from "chalk";

const promptSchemaMain = [
    {
        name: "select",
        description: chalk.yellow.bold("Selecione uma ferramenta (1. QRCODE ou 2. PASSWORD):"),
        pattern: /^[1-2]+$/,
        message: chalk.red.italic("Por favor, selecione uma opção válida (1 ou 2)."),
        required: true
    }
];

export default promptSchemaMain;
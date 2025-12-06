import { render, screen } from "@testing-library/react";
import FormUsuario from "../components/FormUsuario";
import userEvent from "@testing-library/user-event";

describe('Comprobaciones FromUsuarios', () => {
    beforeEach(() => {
        render(<FormUsuario />);
    });

    it('Comprobamos que se renderica el boton', () => {
        const button = screen.getByRole('button', { name: 'Submit' });
        expect(button).toBeInTheDocument();
    });

    it('Se renderiza el campo de texto', () => {
        const input = screen.getByRole('textbox', { name: 'Nombre' });
        expect(input).toBeInTheDocument();
    });

    it('Se renderizo la cabecera en H2', () => {
        const heading = screen.getByRole('heading', { level: 2, name: /Rellena el formulario/i });
        expect(heading).toBeInTheDocument();
    });

    it('Comprobamos que al picar el boton se borra la informacion del cuadro de texto', async () => {
        //Iniciamos el UserEvent
        const usuario = userEvent.setup();

        //Simulamkos un campo de texto
        const input = screen.getByRole('textbox', { name: 'Nombre' });
        const button = screen.getByRole('button', { name: 'Submit' });
        //Simulamos que borra el campo de texto
        await usuario.clear(input);
        //Simulamos que escribimos algo en el campo de texto  
        await usuario.type(input, 'Angel');
        //Simulamos que se usa el boton
        await usuario.click(button);
        //Comprobamos que se ha quedado el area en blanco
        expect(input.value).toBe('');
    });


    });
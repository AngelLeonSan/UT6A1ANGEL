import { render, screen } from "@testing-library/react";
import TextBox2 from "../components/TextBox2";
import userEvent from "@testing-library/user-event";

describe('TextBox2 componente', () => {

    let caja;
    let boton;
    beforeEach(() => {
        render(<TextBox2 />);
      //el name de Box lo definimos en su atributo title (fijarse en el código)
        caja = screen.getByRole('caja', { name: 'es una caja' });
        //el name del botón es el propio título que le ponemos al botón
        boton = screen.getByRole('button', { 
            name: 'Pulsa para modificar el color del texto' });
    });

    it('Comprobacion renderizacion caja', () => {
        expect(caja).toBeInTheDocument();
    });

    it('se renderiza el botón', () => {
        expect(boton).toBeInTheDocument();
    });

    it('al pulsar el botón cambia el color del texto', async () => {
        const user = userEvent.setup();
        await user.click(boton);
        expect(caja).toHaveStyle({
            color: 'rgb(0,0,0)'
        });
    });
});
import { describe, expect, it } from 'vitest';
import { invalidContactFields } from '../src/lib/contact-rules';

const valid = {
  name: 'Alexander',
  email: 'alex@example.com',
  message: 'Mensaje suficientemente largo para pasar la validación.',
  consent: true,
};

describe('invalidContactFields', () => {
  it('no marca ningún campo cuando los valores son válidos', () => {
    expect(invalidContactFields(valid)).toEqual([]);
  });

  it('rechaza un nombre de solo espacios', () => {
    expect(invalidContactFields({ ...valid, name: '   ' })).toEqual(['name']);
  });

  it('rechaza un email sin dominio', () => {
    expect(invalidContactFields({ ...valid, email: 'alex@' })).toEqual(['email']);
  });

  it('rechaza un mensaje de menos de 20 caracteres tras recortar', () => {
    expect(invalidContactFields({ ...valid, message: '   corto   ' })).toEqual(['message']);
  });

  it('exige consentimiento explícito', () => {
    expect(invalidContactFields({ ...valid, consent: false })).toEqual(['consent']);
  });

  it('acumula los campos inválidos en el orden del formulario', () => {
    expect(
      invalidContactFields({ name: '', email: 'no', message: '', consent: false })
    ).toEqual(['name', 'email', 'message', 'consent']);
  });
});

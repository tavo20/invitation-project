import { AdminClienteDetalle, AdminEventoDetalle } from './admin.models';

/** Mensaje de WhatsApp con el link privado y lo que incluye el paquete. Vacío si no hay link. */
export const mensajeNovios = (e: AdminEventoDetalle): string => {
  if (!e.links.novios) return '';
  const boda = e.tipo === 'boda';
  const nombre = boda ? e.nombre.replace(/ & /g, ' y ') : '';
  const partes = [
    `¡Hola${nombre ? ` ${nombre}` : ''}! 💌 Aquí tienen todo lo de su ${boda ? 'boda' : 'evento'} en un solo link:\n${e.links.novios}`,
    'Es privado, solo para ustedes. Guárdenlo y no lo compartan con los invitados.',
  ];
  if (e.modulos.invitacion) {
    partes.push(
      '*✉️ Invitación*\nEn "Editar invitación" cambian fotos, textos, canción, fecha y lugares. Al terminar, toquen "Publicar cambios".',
      '*✅ Confirmaciones*\nCrean a cada invitado con sus cupos, le envían su link personal y ven quién va y quién falta.',
      '*🪑 Mesas*\nCrean las mesas y le asignan puesto a cada invitado.',
    );
  }
  if (e.modulos.galeria) {
    partes.push('*📸 Fotos de los invitados*\nDescarguen el QR y pónganlo en las mesas: cada invitado sube sus fotos y videos desde el celular.');
  }
  if (e.modulos.musica) {
    partes.push('*🎶 Música de la fiesta*\nTiene otro QR para pedir y votar canciones. Con "Copiar link para el DJ" le envían a su DJ el panel con los pedidos.');
  }
  partes.push(
    e.modulos.invitacion
      ? 'No hay que instalar nada. Empiecen por editar la invitación, porque ahora tiene datos de ejemplo. Cualquier duda, me escriben 😊'
      : 'No hay que instalar nada. Cualquier duda, me escriben 😊',
  );
  return partes.join('\n\n');
};

export const mensajeAcceso = (c: AdminClienteDetalle, email: string, clave: string): string =>
  [
    `¡Hola ${c.nombre}! Ya tienes tu panel de eventos:`,
    `https://www.invitapp.art/panel/ingresar${c.slug ? `/${c.slug}` : ''}`,
    `Correo: ${email}\nContraseña temporal: ${clave}`,
    'Al entrar te pide crear tu propia contraseña. Desde ahí creas los eventos, compartes los links y sigues las confirmaciones.',
  ].join('\n\n');

/** Contraseña temporal fácil de dictar (sin letras que se confunden). */
export const claveTemporal = (): string => {
  const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
  // Descarta los bytes que sobran para que todas las letras salgan con la misma probabilidad
  const tope = 256 - (256 % abc.length);
  let out = '';
  while (out.length < 12) {
    for (const b of crypto.getRandomValues(new Uint8Array(24))) if (b < tope && out.length < 12) out += abc[b % abc.length];
  }
  return out.match(/.{4}/g)!.join('-');
};

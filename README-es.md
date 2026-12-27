[English](README.md) · [Español](README-es.md) · [简体中文](README-zh.md)

# Magpie Routing para DeepSeek Harness

**Ve cada decisión de enrutado de tu gateway Magpie — en vivo, dentro de DeepSeek Harness.**

![Demo en vivo de Magpie Routing](assets/demo.gif)

Cuando DeepSeek Harness envía peticiones a través de un gateway local [Magpie](https://github.com/yetone/magpie), la selección de modelo, los *failovers*, los *cooldowns* y las cuotas de proveedor ocurren normalmente fuera de la vista. **Magpie Routing** trae todo ese recorrido de enrutado directamente a tu sesión activa de DSH para entender qué acaba de pasar de un solo vistazo.

## Por qué marca la diferencia

- **Enrutado en vivo mientras ocurre** — observa fluir el modelo o grupo solicitado desde DSH hasta Magpie y el proveedor/asiento ganador, con estimación en vivo de `tok/s` en la propia píldora de cabecera.
- **Detecta failovers y cuellos de botella al instante** — revisa cada intento, reintento, descanso (*cooldown*) y motivo de cambio (`moved`) sin salir de tu conversación.
- **Contexto y cuotas en el mismo panel** — desglosa los tokens del prompt (*system*, *tools*, *history*, *user*) y consulta las ventanas de cuota y saldos de cada proveedor en el mismo overlay.
- **Cero cambio de contexto** — panel flotante anclable (`S` / `M` / `L`) con botón **Mask** de un clic antes de compartir capturas.

## Qué ves en DSH

- **Píldora en la cabecera de sesión** (arriba a la derecha): muestra el modelo o grupo activo, la velocidad estimada en streaming (`tok/s`) y el estado de conexión con el gateway.
- **Pestaña Stage**: flujo animado `DSH → Magpie → candidatos`, asiento ganador, motivos de *fallback*/cambio y asientos en descanso.
- **Pestaña Context**: uso de la ventana de contexto y desglose de tokens por sección del prompt, herramientas principales y archivos.
- **Pestaña Requests**: turnos enrutados recientes filtrados por **This session** o **All DSH**, con botón **Replay** para reproducir la animación de enrutado.
- **Pestaña Quotas**: ventanas de cuota por proveedor, saldo restante y temporizadores de reinicio.

## Instalación

Requiere **DeepSeek Harness 0.3.0-rc.4** o superior.

En DSH, abre **Plugins → Add plugin** y elige una fuente:

- **npm** (recomendado): `@magnostud10/magpie-routing`
- **GitHub** (commit fijado de una versión): `git+https://github.com/MagnoStud10/magpie-routing#<commit-sha>`

Página del paquete: [npmjs.com/package/@magnostud10/magpie-routing](https://www.npmjs.com/package/@magnostud10/magpie-routing)

## Inicio rápido

1. Asegúrate de tener tu gateway local **Magpie** en marcha (por defecto `http://127.0.0.1:3425`).
2. En **DeepSeek Harness**, abre **Plugins → Add plugin** e instala `@magnostud10/magpie-routing` (o añade la URL del repositorio / carpeta local).
3. Abre cualquier sesión y haz clic en la píldora **Magpie Routing** en la esquina superior derecha de la cabecera.

## Configuración

Por defecto, Magpie Routing se conecta a `http://127.0.0.1:3425`. Para apuntar a otra URL del gateway, usa cualquiera de estas opciones:

- **Configuración del plugin** en tu perfil de DSH:
  ```yaml
  magpieBaseUrl: http://127.0.0.1:3425
  ```
- **Variable de entorno**:
  ```bash
  DSH_MAGPIE_BASE_URL=http://127.0.0.1:3425
  ```

`magpieBaseUrl` tiene prioridad sobre `DSH_MAGPIE_BASE_URL`.

## Cómo funciona

- Se conecta al flujo SSE local `/v1/magpie/route-events` y a los endpoints de snapshot, trazas, cuotas y concurrencia de Magpie, exponiendo dos rutas autenticadas del host (`/magpie-routing/state` y `/magpie-routing/events`) a la interfaz de DSH.
- Escucha de forma pasiva los eventos de sesión y streaming de DSH para estimar la velocidad en vivo y correlacionar turnos.
- **Solo lectura**: observa el enrutado y nunca modifica peticiones, credenciales ni la configuración del gateway.
- **Nota de atribución**: como Magpie no expone IDs de sesión de DSH en snapshot ni trace, la correlación usa `agent=dsh`, modelo/grupo solicitado y ventanas temporales, y es aproximada cuando varios turnos de DSH coinciden en paralelo sobre el mismo modelo o grupo.

## Compatibilidad

- **DeepSeek Harness**: `^0.3.0-rc.4 || ^0.4.0-rc.1` (probado en `0.3.0-rc.4` y `0.4.0-rc.1`)
- **Magpie**: probado en `0.1.6661`
- **SO**: Windows, macOS, Linux

## Licencia y atribución

[MIT](LICENSE) — Copyright (c) 2026 MagnoStud10.

La silueta del pájaro Magpie y la ilustración de vuelo están adaptadas de [yetone/magpie](https://github.com/yetone/magpie) (licencia MIT). Consulta [SECURITY.md](SECURITY.md) para el protocolo de reporte de seguridad.

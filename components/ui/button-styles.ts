/**
 * Soft "floating" button surfaces.
 *
 * The old style used a hard 3-4px drop edge (`0_4px_0_0`) that vanished on
 * press. These replace it with a soft halo: a crisp 1px rim, a faint blurred
 * bloom around it, and a diffuse drop shadow — so the button reads as resting
 * above the surface rather than sitting on a plinth. Pressing compresses the
 * halo and adds an inset shadow for a soft, tactile click.
 *
 * All variants pair with `transition-[background-color,box-shadow,transform,color]
 * duration-300 ease-out` on the element.
 */

/** Dark (indigo) buttons on the page background. */
export const softShadowDark =
  "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),inset_0_-10px_18px_-14px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.13),0_0_0_4px_rgba(255,255,255,0.045),0_14px_30px_-12px_rgba(0,0,0,0.95)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.13),inset_0_-10px_18px_-14px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.2),0_0_0_6px_rgba(255,255,255,0.07),0_18px_34px_-14px_rgba(0,0,0,0.95)] active:translate-y-[1px] active:shadow-[inset_0_3px_9px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.09),0_0_0_3px_rgba(255,255,255,0.03),0_4px_10px_-3px_rgba(0,0,0,0.8)]";

/** Compact dark controls: icon buttons, copy chips. */
export const softShadowDarkSm =
  "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(255,255,255,0.12),0_0_0_3px_rgba(255,255,255,0.04),0_8px_18px_-8px_rgba(0,0,0,0.9)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_0_0_1px_rgba(255,255,255,0.18),0_0_0_5px_rgba(255,255,255,0.06),0_12px_22px_-10px_rgba(0,0,0,0.95)] active:translate-y-[1px] active:shadow-[inset_0_2px_5px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.08),0_0_0_2px_rgba(255,255,255,0.03),0_2px_6px_-2px_rgba(0,0,0,0.7)]";

/** Light (almond-silk) buttons — bright top edge, dark drop, warm bloom. */
export const softShadowLight =
  "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6),inset_0_-8px_14px_-12px_rgba(0,0,0,0.35),0_0_0_1px_rgba(201,173,167,0.4),0_0_0_4px_rgba(201,173,167,0.1),0_14px_30px_-12px_rgba(0,0,0,0.95)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.75),inset_0_-8px_14px_-12px_rgba(0,0,0,0.3),0_0_0_1px_rgba(242,233,228,0.7),0_0_0_6px_rgba(242,233,228,0.2),0_18px_34px_-14px_rgba(0,0,0,0.95)] active:translate-y-[1px] active:shadow-[inset_0_3px_9px_rgba(0,0,0,0.42),0_0_0_1px_rgba(201,173,167,0.34),0_0_0_3px_rgba(201,173,167,0.08),0_4px_10px_-3px_rgba(0,0,0,0.7)]";

/** Error / retry action with a warm halo. */
export const softShadowDanger =
  "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_0_0_1px_rgba(248,113,113,0.2),0_0_0_4px_rgba(248,113,113,0.07),0_12px_26px_-12px_rgba(127,29,29,0.95)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.11),0_0_0_1px_rgba(248,113,113,0.32),0_0_0_6px_rgba(248,113,113,0.11),0_16px_32px_-14px_rgba(127,29,29,0.95)] active:translate-y-[1px] active:shadow-[inset_0_2px_6px_rgba(0,0,0,0.5),0_0_0_1px_rgba(248,113,113,0.16),0_0_0_3px_rgba(248,113,113,0.05),0_3px_8px_-3px_rgba(127,29,29,0.8)]";

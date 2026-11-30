/**
 * Current promotion (from Klaudia's Black Friday post, November 2026).
 * Set `enabled: false` as soon as the offer ends — UK pricing rules (CMA)
 * require "was" prices to be genuine and offers not to run indefinitely.
 */
export type OfferItem = { name: string; price: string; was: string };

export const offer = {
  enabled: true,
  title: "Black Friday",
  subtitle: "Exclusive offer · limited time only",
  items: [
    { name: "Posh Lips + chin filler", price: "£369", was: "£450" },
    { name: "Posh Lips + skin booster", price: "£349", was: "£500" },
    { name: "Eye polynucleotides package (3 sessions)", price: "£429", was: "£540" },
  ] as OfferItem[],
};

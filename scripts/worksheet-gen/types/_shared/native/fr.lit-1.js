/**
 * fr.lit-1.js — the French CP pages of 23 worksheet types that exist in another language (Batch fr-lit-1, Daily Teaching
 * System, 2026-12-21). Page code: _fr-lit-1-pages.js (every page takes its bank as a parameter); words, stories and poems:
 * data/literacy/fr-lit-1-native.js. SKILL: the description of the French page (120-170 characters) and its short clause.
 */
'use strict';
const P = require('./_fr-lit-1-pages.js');
const B = require('../../../data/literacy/fr-lit-1-native.js');
const SKILL = {
  'G1-679': ["Je lève la main, j’écoute, j’attends mon tour : l’enfant reconnaît les règles de l’échange en images, puis donne son avis et dit pourquoi.", "Lever la main, écouter et donner son avis."],
  'G1-685': ["Une lettre, un mot ou une phrase ? L’enfant entoure la bonne réponse, compte les lettres d’un mot et les mots d’une phrase, même les plus petits.", "Distinguer une lettre, un mot et une phrase."],
  'G1-687': ["L’adulte lit une courte histoire ; l’enfant entoure les images qui répondent, remet les moments dans l’ordre et explique pourquoi les choses arrivent.", "Écouter une histoire et retenir l’essentiel."],
  'G1-730': ["Tous les mots sont collés ! L’enfant les sépare par un trait, choisit la phrase qui a les bons espaces et récrit la phrase en laissant un espace entre les mots.", "Séparer les mots d’une phrase."],
  'G2-638': ["Je raconte, je demande ou je m’exclame ? L’enfant lit la phrase, écrit le signe qui manque à la fin et transforme une phrase en question avec « est-ce que ».", "Choisir le point, le « ? » ou le « ! »."],
  'G1-734': ["Qui est rusé, qui est peureux, qui est courageux ? L’enfant écoute un conte, décrit les personnages et trouve dans leurs actions ce qui montre leur caractère.", "Décrire les personnages d’un conte."],
  'G1-887': ["L’enfant lit de petits textes, cherche les indices et devine ce qui n’est pas écrit : le lieu, le moment, le métier ou ce que ressent un personnage.", "Deviner ce que le texte ne dit pas."],
  'G1-739': ["Une histoire de six, huit ou dix lignes numérotées : l’enfant lit seul, entoure la réponse et écrit le numéro de la ligne qui la prouve.", "Lire dix lignes et prouver sa réponse."],
  'G1-747': ["Un mot nouveau dans la phrase ? L’enfant le découpe en syllabes, relit toute la phrase et choisit le bon sens au lieu de deviner au hasard.", "Lire et comprendre un mot nouveau."],
  'G1-886': ["L’enfant lit une petite histoire et la relie à sa vie, à un livre ou à un film. Il commence par reconnaître les liens, puis il écrit les siens.", "Relier une histoire à sa vie et à d’autres histoires."],
  'G2-651': ["Fruits, outils, vêtements ou animaux ? L’enfant trouve l’intrus, donne le nom du groupe, puis range neuf mots en colonnes et explique son tri.", "Ranger des mots et nommer les groupes."],
  'G2-652': ["La glace que l’on mange ou celle de la patinoire ? L’enfant lit la phrase, choisit le bon sens du mot et écrit une phrase pour chaque sens.", "Comprendre un mot qui a deux sens."],
  'G1-786': ["L’enfant lit trois fois le même texte, compte les mots lus en une minute et répond à deux questions : il entend et il voit ses progrès.", "Relire un texte pour lire mieux."],
  'G1-708': ["Deux images, quelques mots, une phrase : l’enfant dit sa phrase, l’écrit en cursive avec une majuscule et un point, puis il la relit et coche.", "Écrire une phrase complète pour une image."],
  'G1-740': ["Je m’appelle, j’ai, j’aime, je sais : l’enfant termine des phrases sur lui-même, lit le texte d’un autre enfant, puis écrit son propre petit texte.", "Écrire quelques phrases sur soi."],
  'G1-741': ["Une liste pour le pique-nique, un mot pour Papa : l’enfant lit et écrit deux textes de tous les jours et apprend à dire à qui, quoi et de la part de qui.", "Écrire une liste et un petit mot."],
  'G1-750': ["D’abord, puis, à la fin : l’enfant remet une histoire dans l’ordre, invente la sienne en trois dessins et l’écrit avec un début, un problème et une fin.", "Inventer une histoire avec un début et une fin."],
  'G1-742': ["Il manque une majuscule, un point, ou le même mot revient trop souvent : l’enfant relit des phrases, les corrige, puis améliore un petit texte.", "Relire, corriger et améliorer un texte."],
  'G1-692': ["Une petite poésie à apprendre par cœur : l’enfant relie les rimes, retrouve les mots effacés et la récite devant la classe avec le ton.", "Apprendre une poésie et la réciter."],
  'G1-737': ["Qu’est-ce que c’est ? D’où ça vient ? L’enfant prépare une petite fiche avec des mots, présente son objet à la classe et répond aux questions.", "Préparer et présenter un objet."],
  'G2-731': ["L’enfant écoute un petit exposé, répond à des questions et apprend à faire une remarque utile : ce qu’il a aimé, un conseil, une question.", "Écouter un exposé et faire une remarque utile."],
  'G2-663': ["Contes, documentaires, poésies ou bandes dessinées ? L’enfant trouve le bon rayon, range des noms d’auteurs et choisit un livre pour lui.", "Trouver et choisir un livre à la bibliothèque."],
  'G2-665': ["La date, le titre, l’auteur, un avis en étoiles : l’enfant lit la fiche d’un autre lecteur, puis remplit la sienne et dit pourquoi il a aimé le livre.", "Garder une trace de ses lectures."],
};
module.exports = Object.fromEntries(Object.keys(P.PAGES).map((id) => [id, {
  build: (args, ctx) => P.buildPage(id, B, args, ctx), verify: P.verify, levelSetWords: P.levelSetWords,
  chain: (spec) => ({ ageRangeByLocale: { ...(spec.ageRangeByLocale || {}), fr: '6-8' }, skillSentence: { ...(spec.skillSentence || {}), fr: { full: SKILL[id][0], short: SKILL[id][1] } } }),
}]));

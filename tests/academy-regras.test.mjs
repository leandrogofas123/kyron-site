// Testes das regras puras da Kyron Academy (nível, dia de estudo no fuso de
// São Paulo, sequência com congelamento, revisão do dia, CSV, cursos).
// Roda com Node nativo, sem Prisma/banco: `npm test`
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  campoCsv, checkoutValido, chaveDia, diaSeguinte, diasEntre, escolherPerguntasDoDia, formatarPreco,
  inicioDoDia, mesmoDia, nivelPorXp, precoParaCentavos, progressoNivel, proximaSequencia,
  sequenciaVigente, situacaoAluno, xpRevisao,
} from "../src/lib/academy/regras-puras.ts";

const sp = (s) => new Date(`${s}-03:00`); // horário de Brasília explícito

test("nivelPorXp: nos limiares exatos e entre eles", () => {
  assert.equal(nivelPorXp(0), "Recruta");
  assert.equal(nivelPorXp(199), "Recruta");
  assert.equal(nivelPorXp(200), "Operador");
  assert.equal(nivelPorXp(599), "Operador");
  assert.equal(nivelPorXp(600), "Especialista");
  assert.equal(nivelPorXp(1199), "Especialista");
  assert.equal(nivelPorXp(1200), "Hunter");
  assert.equal(nivelPorXp(50_000), "Hunter");
});

test("nivelPorXp: XP negativo cai em Recruta", () => {
  assert.equal(nivelPorXp(-10), "Recruta");
});

test("progressoNivel: quanto falta e percentual", () => {
  assert.deepEqual(progressoNivel(100), { atual: "Recruta", proximo: "Operador", faltam: 100, percentual: 50 });
  assert.equal(progressoNivel(1300).proximo, null);
  assert.equal(progressoNivel(1300).percentual, 100);
});

test("mesmoDia: mesma data em horários diferentes (Brasília)", () => {
  assert.equal(mesmoDia(sp("2026-08-12T08:00:00"), sp("2026-08-12T23:59:00")), true);
});

test("mesmoDia: estudo às 22h de Brasília continua no mesmo dia (servidor em UTC já virou)", () => {
  assert.equal(mesmoDia(sp("2026-08-12T09:00:00"), sp("2026-08-12T22:30:00")), true);
  assert.equal(chaveDia(sp("2026-08-12T22:30:00")), "2026-08-12");
});

test("mesmoDia: virada da meia-noite de Brasília separa os dias", () => {
  assert.equal(mesmoDia(sp("2026-08-12T23:59:00"), sp("2026-08-13T00:01:00")), false);
});

test("diaSeguinte: 12→13, virada de mês e furo", () => {
  assert.equal(diaSeguinte(sp("2026-08-12T10:00:00"), sp("2026-08-13T09:00:00")), true);
  assert.equal(diaSeguinte(sp("2026-08-31T10:00:00"), sp("2026-09-01T09:00:00")), true);
  assert.equal(diaSeguinte(sp("2026-08-12T10:00:00"), sp("2026-08-14T09:00:00")), false);
  assert.equal(diaSeguinte(sp("2026-08-12T08:00:00"), sp("2026-08-12T20:00:00")), false);
});

test("diasEntre e inicioDoDia", () => {
  assert.equal(diasEntre(sp("2026-12-30T23:00:00"), sp("2027-01-02T01:00:00")), 3);
  assert.equal(inicioDoDia(sp("2026-12-11T00:39:00")).toISOString(), "2026-12-11T03:00:00.000Z");
});

test("proximaSequencia: primeiro dia, mesmo dia, dia seguinte", () => {
  const agora = sp("2026-08-13T10:00:00");
  assert.deepEqual(proximaSequencia({ streak: 0, ultimoAcessoEm: null, congeladoEm: null, agora }), { streak: 1, usouCongelamento: false, contaDia: true });
  assert.deepEqual(proximaSequencia({ streak: 4, ultimoAcessoEm: sp("2026-08-13T07:00:00"), congeladoEm: null, agora }), { streak: 4, usouCongelamento: false, contaDia: false });
  assert.deepEqual(proximaSequencia({ streak: 4, ultimoAcessoEm: sp("2026-08-12T22:00:00"), congeladoEm: null, agora }), { streak: 5, usouCongelamento: false, contaDia: true });
});

test("proximaSequencia: 1 dia de falta usa o congelamento do mês", () => {
  const r = proximaSequencia({ streak: 9, ultimoAcessoEm: sp("2026-08-11T10:00:00"), congeladoEm: null, agora: sp("2026-08-13T10:00:00") });
  assert.deepEqual(r, { streak: 10, usouCongelamento: true, contaDia: true });
});

test("proximaSequencia: congelamento já usado no mês → recomeça", () => {
  const r = proximaSequencia({ streak: 9, ultimoAcessoEm: sp("2026-08-11T10:00:00"), congeladoEm: sp("2026-08-02T10:00:00"), agora: sp("2026-08-13T10:00:00") });
  assert.deepEqual(r, { streak: 1, usouCongelamento: false, contaDia: true });
});

test("proximaSequencia: congelamento do mês passado volta a valer", () => {
  const r = proximaSequencia({ streak: 9, ultimoAcessoEm: sp("2026-09-01T10:00:00"), congeladoEm: sp("2026-08-20T10:00:00"), agora: sp("2026-09-03T10:00:00") });
  assert.equal(r.usouCongelamento, true);
});

test("proximaSequencia: 2+ dias de falta recomeça mesmo com congelamento livre", () => {
  const r = proximaSequencia({ streak: 9, ultimoAcessoEm: sp("2026-08-10T10:00:00"), congeladoEm: null, agora: sp("2026-08-13T10:00:00") });
  assert.equal(r.streak, 1);
});

test("sequenciaVigente: mostra 0 quando a sequência já quebrou", () => {
  const base = { streak: 12, congeladoEm: null, agora: sp("2026-08-20T10:00:00") };
  assert.equal(sequenciaVigente({ ...base, ultimoAcessoEm: sp("2026-08-20T08:00:00") }), 12);
  assert.equal(sequenciaVigente({ ...base, ultimoAcessoEm: sp("2026-08-19T08:00:00") }), 12);
  assert.equal(sequenciaVigente({ ...base, ultimoAcessoEm: sp("2026-08-18T08:00:00") }), 12); // salvável hoje
  assert.equal(sequenciaVigente({ ...base, ultimoAcessoEm: sp("2026-08-18T08:00:00"), congeladoEm: sp("2026-08-05T08:00:00") }), 0);
  assert.equal(sequenciaVigente({ ...base, ultimoAcessoEm: sp("2026-08-15T08:00:00") }), 0);
});

test("escolherPerguntasDoDia: estável no dia, muda entre dias, sem repetir", () => {
  const ids = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  const a = escolherPerguntasDoDia(ids, 7, "2026-12-11");
  assert.deepEqual(a, escolherPerguntasDoDia(ids, 7, "2026-12-11"));
  assert.equal(a.length, 3);
  assert.equal(new Set(a).size, 3);
  const semanas = new Set(["2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15"].map((d) => escolherPerguntasDoDia(ids, 7, d).join(",")));
  assert.ok(semanas.size > 1);
  assert.deepEqual(escolherPerguntasDoDia([5, 5], 1, "2026-12-11"), [5]);
});

test("xpRevisao: 5 por acerto e bônus por gabaritar", () => {
  assert.equal(xpRevisao(3, 3), 20);
  assert.equal(xpRevisao(2, 3), 10);
  assert.equal(xpRevisao(0, 3), 0);
  assert.equal(xpRevisao(0, 0), 0);
});

test("situacaoAluno: faixas de inatividade", () => {
  const agora = sp("2026-08-30T10:00:00");
  assert.equal(situacaoAluno(null, agora), "nunca-comecou");
  assert.equal(situacaoAluno(sp("2026-08-25T10:00:00"), agora), "em-dia");
  assert.equal(situacaoAluno(sp("2026-08-20T10:00:00"), agora), "atencao");
  assert.equal(situacaoAluno(sp("2026-08-01T10:00:00"), agora), "inativo");
});

test("campoCsv: aspas, separador e fórmula injetada", () => {
  assert.equal(campoCsv("Ana"), "Ana");
  assert.equal(campoCsv("Silva; Ana"), '"Silva; Ana"');
  assert.equal(campoCsv('Diz "oi"'), '"Diz ""oi"""');
  assert.equal(campoCsv("=HYPERLINK(1)"), "'=HYPERLINK(1)");
  assert.equal(campoCsv(null), "");
});

test("checkoutValido: só https", () => {
  assert.equal(checkoutValido("https://pay.kiwify.com.br/abc"), "https://pay.kiwify.com.br/abc");
  assert.equal(checkoutValido("http://pay.kiwify.com.br/abc"), null);
  assert.equal(checkoutValido("javascript:alert(1)"), null);
  assert.equal(checkoutValido(""), null);
  assert.equal(checkoutValido("não é link"), null);
});

test("preço: texto ↔ centavos", () => {
  assert.equal(precoParaCentavos("197"), 19700);
  assert.equal(precoParaCentavos("R$ 1.297,90"), 129790);
  assert.equal(precoParaCentavos("97,5"), 9750);
  assert.equal(precoParaCentavos(""), null);
  assert.equal(precoParaCentavos("abc"), null);
  assert.equal(formatarPreco(19700).replace(/\s/g, " "), "R$ 197,00");
});

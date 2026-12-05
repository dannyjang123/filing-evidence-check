// Evidence-check cases.
// To add a case, append an object to this array. Each case needs:
//   id, label ("Illustrative example" until it comes from an executed experiment),
//   company, question, source {title, page, url},
//   options: exactly one with correct: true; each has period, value, note,
//   answer, distractorNote (shown when the reader picks correctly), takeaway.
window.FEC_CASES = [
  {
    id: "nvda-dc-q3-fy2025",
    label: "Illustrative example",
    company: "NVIDIA",
    question: "What was NVIDIA's Data Center revenue for the three months ended October 27, 2024?",
    source: {
      title: "NVIDIA Form 10-Q, quarter ended October 27, 2024",
      page: "Page 23, revenue by specialized markets",
      url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581024000316/nvda-20241027.htm"
    },
    options: [
      {
        period: "Three months ended October 27, 2024",
        value: "$30,771 million",
        correct: true,
        note: "Correct. $30.771 billion is Data Center revenue for the quarter the question asks about."
      },
      {
        period: "Nine months ended October 27, 2024",
        value: "$79,606 million",
        correct: false,
        note: "Not the answer. $79,606 million is a real figure from the same table in the same filing, but it covers nine months, not the three months the question asks about."
      }
    ],
    table: {
      caption: "Revenue by specialized markets (in millions), Form 10-Q page 23",
      columns: ["3 mo. ended Oct 27, 2024", "3 mo. ended Oct 29, 2023", "9 mo. ended Oct 27, 2024", "9 mo. ended Oct 29, 2023"],
      row: "Data Center",
      values: ["30,771", "14,514", "79,606", "29,121"],
      optionColumns: [0, 2]
    },
    answer: "$30.771 billion, for the three months ended October 27, 2024.",
    distractorNote: "The other figure, $79,606 million, is real and comes from the same table, but it covers the nine months ended October 27, 2024.",
    takeaway: "Both numbers sit side by side in the same filing, on the same page, in the same row. An answer that cites the right document can still pick the wrong column."
  }
];

import * as Table from './table.js';

describe("tableFromLists() base", function() {
    // [[headers, rows, classes, expected], ...]
    const testCases = [
        [
            ["Header 1", "Header 2"],
            [
                ["Row 1, Col 1", "Row 1, Col 2"],
                ["Row 2, Col 1", "Row 2, Col 2"]
            ],
            [],
            `
        <table class='standard-table '>
            <thead>
                <tr>
                    <th>Header 1</th><th>Header 2</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>Row 1, Col 1</td><td>Row 1, Col 2</td></tr><tr><td>Row 2, Col 1</td><td>Row 2, Col 2</td></tr>
            </tbody>
        </table>
    `
        ],
        [
            ["A", "B"],
            [],
            ["class1", "class2"],
            `
        <table class='standard-table class1 class2'>
            <thead>
                <tr>
                    <th>A</th><th>B</th>
                </tr>
            </thead>
            <tbody>

            </tbody>
        </table>
    `
        ]
    ];

    test.each(testCases)("Headers: %j, Rows: %j, Classes: %j", function(headers, rows, classes, expected) {
        expect(Table.tableFromLists(headers, rows, classes)).toBe(expected);
    });
});

describe("tableFromDictionaries() base", function() {
    // [[headers, rows, classes, expected], ...]
    const testCases = [
        [
            [["h1", "Header 1"], ["h2", "Header 2"]],
            [
                {h1: "Row 1, Col 1", h2: "Row 1, Col 2"},
                {h1: "Row 2, Col 1", h2: "Row 2, Col 2"}
            ],
            [],
            `
        <table class='standard-table '>
            <thead>
                <tr>
                    <th>Header 1</th><th>Header 2</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>Row 1, Col 1</td><td>Row 1, Col 2</td></tr><tr><td>Row 2, Col 1</td><td>Row 2, Col 2</td></tr>
            </tbody>
        </table>
    `
        ],
        [
            [["id", "ID"], ["name", "Name"]],
            [
                {id: "1", name: "Alice"},
                {id: "2"} // Missing name
            ],
            ["my-table"],
            `
        <table class='standard-table my-table'>
            <thead>
                <tr>
                    <th>ID</th><th>Name</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>1</td><td>Alice</td></tr><tr><td>2</td><td></td></tr>
            </tbody>
        </table>
    `
        ]
    ];

    test.each(testCases)("Headers: %j, Rows: %j, Classes: %j", function(headers, rows, classes, expected) {
        expect(Table.tableFromDictionaries(headers, rows, classes)).toBe(expected);
    });
});

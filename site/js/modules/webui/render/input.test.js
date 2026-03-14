import * as Input from './input.js';

describe('isStandardType()', () => {
    test.each([
        ['bool', true],
        ['string', true],
        ['int', true],
        ['int8', true],
        ['int16', true],
        ['int32', true],
        ['int64', true],
        ['checkbox', false],
        ['json', false],
        ['number', false],
        ['float64', false],
        ['[]string', false],
        ['map[string]string', false],
    ])('type "%s"', (type, expected) => {
        expect(Input.isStandardType(type)).toBe(expected);
    });
});

describe('FieldType', () => {
    describe('inferFieldInformation()', () => {
        const mockContext = { user: { email: 'test@example.com' } };

        test.each([
            [Input.INPUT_TYPE_STRING, Input.INPUT_TYPE_TEXT, ''],
            [Input.INPUT_TYPE_EMAIL, Input.INPUT_TYPE_EMAIL, ''],
            [Input.INPUT_TYPE_PASSWORD, Input.INPUT_TYPE_PASSWORD, ''],
            [Input.INPUT_TYPE_TEXTAREA, Input.INPUT_TYPE_TEXTAREA, ''],
            [Input.INPUT_TYPE_FILE, Input.INPUT_TYPE_FILE, ''],
            ['core.TargetCourseUserSelfOrAdmin', Input.INPUT_TYPE_EMAIL, 'test@example.com'],
            ['core.TargetServerUser', Input.INPUT_TYPE_EMAIL, ''],
            ['int', Input.INPUT_TYPE_NUMBER, ''],
            ['int32', Input.INPUT_TYPE_NUMBER, ''],
            [Input.INPUT_TYPE_BOOL, Input.INPUT_TYPE_CHECKBOX, ''],
            [Input.INPUT_TYPE_SELECT, Input.INPUT_TYPE_SELECT, ''],
            ['float64', Input.INPUT_TYPE_JSON, ''],
            ['unknown', Input.INPUT_TYPE_JSON, ''],
        ])('type "%s" -> parsedType "%s"', (type, expectedParsedType, expectedPlaceholder) => {
            const field = new Input.FieldType(mockContext, 'testField', 'Test Field', { type: type });

            // Re-access private #parsedType through toHTML, or mock console error
            // Since we can't access #parsedType directly, we verify it through isValidType and other observable side effects
            expect(field.isValidType()).toBe(true);

            // Verify the expected parsedType by checking the output of toHTML
            const html = field.toHTML();
            if (expectedParsedType === Input.INPUT_TYPE_SELECT) {
                expect(html).toContain('<select');
            } else if (expectedParsedType === Input.INPUT_TYPE_TEXTAREA) {
                expect(html).toContain('<textarea');
            } else {
                let htmlType = expectedParsedType;
                if (htmlType === Input.INPUT_TYPE_JSON) {
                    htmlType = Input.INPUT_TYPE_TEXT;
                }
                expect(html).toContain(`type="${htmlType}"`);
            }

            // Check placeholders
            if (expectedPlaceholder !== '') {
                expect(field.placeholder).toBe(expectedPlaceholder);
            }
        });

        test('special field names', () => {
            const emailField = new Input.FieldType(mockContext, 'user-email', 'Email');
            expect(emailField.placeholder).toBe('test@example.com');

            const passField = new Input.FieldType(mockContext, 'user-pass', 'Password');
            expect(passField.placeholder).toBe('<current token>');
        });

        test('required fields', () => {
            const requiredField = new Input.FieldType(mockContext, 'reqField', 'Req Field', { required: true });
            expect(requiredField.additionalAttributes).toContain('required');
            expect(requiredField.displayName).toContain('<span class="required-color">*</span>');
        });

        test('bool sets specific attributes', () => {
            const boolField = new Input.FieldType(mockContext, 'boolField', 'Bool Field', { type: Input.INPUT_TYPE_BOOL });
            expect(boolField.inputClasses).toContain('checkbox-field');
            expect(boolField.additionalAttributes).toContain('value="true"');
            expect(boolField.labelBefore).toBe(false);

            const boolFieldDefault = new Input.FieldType(mockContext, 'boolFieldDef', 'Bool Field', { type: Input.INPUT_TYPE_BOOL, defaultValue: 'false' });
            expect(boolFieldDefault.additionalAttributes).toContain('value="false"');
        });
    });
});

describe('SelectOption', () => {
    test('toHTML generates correct HTML', () => {
        const option1 = new Input.SelectOption('val1', 'Display 1');
        expect(option1.toHTML('default')).toBe('<option value="val1">Display 1</option>');

        const option2 = new Input.SelectOption('val2', 'Display 2');
        expect(option2.toHTML('val2')).toBe('<option value="val2" selected>Display 2</option>');
    });
});

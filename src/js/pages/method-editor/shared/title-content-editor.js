import React, { Component } from 'react';
import { Form, Row, Col, Input } from 'antd';
import { Editor } from '../../../shared/editor';
import { translations } from '../../../translations';

const FormItem = Form.Item;

/**
 * form field to add the important content of the method
 * @extends Component
 */
export class TitleContentEditor extends Component {
    constructor(props) {
        super(props);

        this.state = {
            id: this.props.id,
            title: this.props.title,
            content: this.props.content,
            validTitle: typeof this.props.title === 'string' && this.props.title !== '',
            validContent: typeof this.props.content === 'object'
                && !(this.props.content.blocks.length === 1
                && this.props.content.blocks[0].type === 'paragraph'
                && this.props.content.blocks[0].data.text === '<br>'),
        };

        this.handleContentChange = this.handleContentChange.bind(this);
        this.handleTitleChange = this.handleTitleChange.bind(this);
    }

    /**
     * @todo is maintaining an internal state necessary?
     * @param e
     */
    handleTitleChange(e) {
        const title = e.target.value;
        const isValid = (typeof title === 'string' && title !== '');
        this.setState({
            title: e.target.value,
            validTitle: isValid,
        });

        // code needs to be duplicate, because otherwise there's a delay
        this.props.handleUpdate({
            id: this.state.id,
            title: title,
            content: this.state.content,
            valid: isValid && this.state.validContent,
        });
    }

    /**
     * @todo is maintaining an internal state necessary?
     * @param content
     */
    handleContentChange(content) {
        // is invalid if there is 1 paragraph block containing '<br>'
        const isValid = !(content.blocks.length === 1 && content.blocks[0].type === 'paragraph' && content.blocks[0].data.text === '<br>');
        this.setState({
            content: content,
            validContent: isValid,
        });

        // code needs to be duplicate, because otherwise there's a delay
        this.props.handleUpdate({
            id: this.state.id,
            title: this.state.title,
            content: content,
            valid: this.state.validTitle && isValid,
        });
    }

    /**
     * render method
     * @return {ReactElement} markup
     * @private
     */
    render() {
        const validTitle = (this.state.validTitle === false) ? 'error' : null;
        const helpTitle = (this.state.validTitle === false) ? translations.error_empty_title : null;
        const validContent = (this.state.validContent === false) ? 'error' : null;
        const helpContent = (this.state.validContent === false) ? translations.error_empty_content : null;

        return (
            <Row>
                <Col span={24}>
                    <FormItem
                        help={helpTitle}
                        validateStatus={validTitle}
                    >
                        <Input
                            placeholder={translations.placeholderTitle}
                            value={this.state.title}
                            size="large"
                            onChange={this.handleTitleChange}/>
                    </FormItem>
                    <FormItem
                        validateStatus={validContent}
                        help={helpContent}
                    >
                        <Editor
                            key={this.state.id}
                            id={this.state.id}
                            data={this.state.content}
                            onChange={this.handleContentChange}
                        />
                    </FormItem>
                </Col>
            </Row>
        );
    }
}
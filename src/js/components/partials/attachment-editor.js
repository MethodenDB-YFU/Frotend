import React, { Component } from 'react';
import { Form, Input } from 'antd';
import { Editor } from '../../shared/editor';
import { translations } from '../../translations';

const FormItem = Form.Item;

/**
 * form field to add the important content of the method
 * @extends Component
 */
export class AttachmentEditor extends Component {
    constructor(props) {
        super(props);

        this.state = {
            id: this.props.data.id,
            title: this.props.data.title,
            content: this.props.data.content,
        };

        this.handleEditorChange = this.handleEditorChange.bind(this);
        this.handleTitleChange = this.handleTitleChange.bind(this);
    }

    handleEditorChange(content) {
        this.setState({
            content: content,
        });
        this.props.handleUpdate(this.state);
    }

    handleTitleChange(e) {
        this.setState({
            title: e.target.value
        });
        this.props.handleUpdate(this.state);

    }

    componentWillUnmount() {
        this.props.handleUpdate(this.state);
    }

    /**
     * render method
     * @return {ReactElement} markup
     * @private
     */
    render() {

        return (
            <div className={this.props.className}>
                <FormItem label={translations.attachment_title}>
                    <Input
                        placeholder={translations.attachment_title}
                        value={this.state.title} size="large"
                        onChange={this.handleTitleChange}
                    />
                </FormItem>
                <FormItem>
                    <Editor
                        data={this.state.content}
                        onChange={this.handleEditorChange}
                    />
                </FormItem>
            </div>
        );
    }
}
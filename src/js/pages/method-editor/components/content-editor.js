import React, { Component } from 'react';
import { Row, Col } from 'antd';
import { TitleContentEditor } from '../shared/title-content-editor';

/**
 * form field to add the important content of the method
 * @extends Component
 */
export class ContentEditor extends Component {
    constructor(props) {
        super(props);

        this.state = {
            title: this.props.method.title,
            content: this.props.method.content,
        };

        this.handleUpdate = this.handleUpdate.bind(this);
    }

    handleUpdate(data) {
        const { title, content, valid } = data;
        this.setState({ title, content, valid });

        let { method } = this.props;
        method.title = title;
        method.content = content;
        this.props.handleForm(method);

        this.props.disableNav(!valid);
    }


    /**
     * render method
     * @return {ReactElement} markup
     * @private
     */
    render() {
        return (
            <div className={this.props.className}>
                <Row>
                    <Col span={24}>
                        <TitleContentEditor
                            handleUpdate={this.handleUpdate}
                            title={this.state.title}
                            content={this.state.content}
                        />
                    </Col>
                </Row>
            </div>
        );
    }
}
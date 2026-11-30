import React, { Component } from 'react';
import { Tabs, message } from 'antd';
import { translations } from '../../../translations';
import { addAttribute, updateAttribute, delAttribute, getAttribute } from '../../../helpers';
import { TitleContentEditor } from '../shared/title-content-editor';
import v4 from 'uuid';

const TabPane = Tabs.TabPane;

/**
 * @todo before creation the IDs need to be stripped. Otherwise the backend will return an error for detached objects
 *
 * form field to add attachments to the method like graphics or texts
 * @extends Component
 */
export class AttachmentEditor extends Component {
    constructor(props) {
        super(props);

        this.state = {
            attachments: this.props.method.attachments,
            active: '',
            valid: this.props.valid,
        };

        this.onTabPaneClick = this.onTabPaneClick.bind(this);
        this.onTabPaneEdit = this.onTabPaneEdit.bind(this);
        this.addAttachment = this.addAttachment.bind(this);
        this.removeAttachment = this.removeAttachment.bind(this);
        this.handleUpdate = this.handleUpdate.bind(this);
        this.validate = this.validate.bind(this);
        this.sync = this.sync.bind(this);
    }

    /**
     * checks if active tab is valid, sets state and syncs.
     * @return boolean isValid
     */
    validate() {
        const isValid = !!((this.state.attachments.length === 0) || (this.state.attachments.length > 0 && this.state.valid));
        this.setState({valid: isValid});
        return isValid;
    }

    onTabPaneEdit(key, action) {
        switch (action) {
        case 'add':
            this.validate()
                ? this.addAttachment()
                : message.warning('Active Attachment needs to be valid');
            this.setState({valid: false});
            break;
        case 'remove':
            this.removeAttachment(key);
            break;
        }
    }

    addAttachment() {
        const active = v4();
        const attachment = {
            id: active,
            title: translations.add_attachment,
            content: {
                blocks: [{
                    type: 'header',
                    data: {
                        text: translations.new_attachment,
                        level: 1
                    }
                }]
            }
        };

        const attachments = addAttribute(this.state.attachments, attachment);
        const valid = false;
        this.setState({attachments,active,valid});
    }

    /**
     * @todo last attachment can't be deleted
     * @param key
     */
    removeAttachment(key) {
        const attachment = getAttribute(this.state.attachments, key);
        const attachments = delAttribute(this.state.attachments, attachment);
        this.setState({attachments});
    }

    onTabPaneClick(active) {
        this.validate()
            ? this.setState({active})
            : message.warning('Active Attachment needs to be valid');

    }

    sync() {
        let { method } = this.props;
        method.attachments = this.state.attachments;
        this.props.handleForm(method);
        this.props.disableNav(!this.state.valid);
    }

    /**
     * @param attachment
     */
    handleUpdate(data) {
        console.log('hanldeUopdate called', data.title);
        const { id, title, content, valid } = data;
        const attachments = updateAttribute(this.state.attachments, {id, title, content});
        this.setState({attachments, valid});

        this.sync();
    }

    /**
     * render method
     * @return {ReactElement} markup
     * @private
     */
    render() {
        return (
            <Tabs
                activeKey={this.state.active}
                tabPosition='left'
                onChange={this.onTabPaneClick}
                onEdit={this.onTabPaneEdit}
                type='editable-card'
                tabBarStyle={{minWidth: '180px'}}>
                {
                    this.state.attachments.map((attachment) => <TabPane tab={attachment.title} key={attachment.id}>
                        <TitleContentEditor
                            id={attachment.id}
                            title={attachment.title}
                            content={attachment.content}
                            handleUpdate={this.handleUpdate}
                        />
                    </TabPane>)
                }
            </Tabs>
        );
    }
}
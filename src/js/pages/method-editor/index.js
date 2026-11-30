import React, { Component } from 'react';
import { Button, Col, Form, Icon, Row, Steps, Divider } from 'antd';
import { translations as t} from '../../translations';
import { urlHelper } from '../../helpers';
import { urlConstants } from '../../constants';
import { ContentEditor } from './components/content-editor';
import { AttachmentEditor } from './components/attachment-editor';
import { MetadataEditor } from './components/metadata-editor';
import { SummaryView } from './components/summary-view';
import { openNotification } from '../../shared/notification';
import { history } from '../../helpers';

/**
 * @type {Steps.Step}
 */
const Step = Steps.Step;

const translations = {...t, page_title: 'Neue Methode Erstellen'};

const buildPayload = (data) => {
    return {
        attachments: data.attachments.map(item => {
            return {
                //id: item.id, // id needs to be removed when creating attachments. @todo will break on update!
                content: JSON.stringify(item.content.blocks), // content needs to be a string. Otherwise backend tries to deserialize. Stripping editor version and timestamp here.
                title: item.title
            };
        }),
        title: data.title,
        content: JSON.stringify(data.content.blocks),
        seminar_type: data.seminarType.id,
        seminar_goals: data.seminarGoals.map((item) => item.id),
        method_levels: data.methodLevels,
        method_types: data.methodTypes
    };
};

export class MethodEditor extends Component {
    constructor(props) {
        super(props);

        /**
         * @property {number} currentStep set step in form
         * @method {object} method object that's being worked on
         */
        this.state = {
            currentStep: 0,
            valid: false,
            method: {
                attachments: [],
                title: '',
                content: '',
                seminarType: '',
                seminarGoals: [],
                methodLevels: [],
                methodTypes: []
            }
        };

        this.nextStep = this.nextStep.bind(this);
        this.prevStep = this.prevStep.bind(this);
        this.handleUpdate = this.handleUpdate.bind(this);
        this.saveMethod = this.saveMethod.bind(this);
        this.disableNavigation = this.disableNavigation.bind(this);
    }

    /**
     *
     * @param value boolean
     */
    disableNavigation(value) {
        this.setState({valid: value});
    }

    handleUpdate(method) {
        this.setState({method});
    }

    saveMethod() {
        const payload = buildPayload(this.state.method);
        let fetchParams = urlHelper.buildFetchParams(urlConstants.createMethod, '', payload);
        fetch(fetchParams.url, fetchParams.request)
            .then((response) => {
                switch (response.status) {
                case 201:
                    return response.json();
                case 400:
                    console.error('400', response);
                    throw ('400 error');
                }
            }).catch(() => {
                //@todo provide option to download JSON as file?
                openNotification('error', translations.create_method_error, translations.create_method_error_text);
            }).then(() => {
                history.push('/');
            });
    }

    /**
     * @todo display error message when user tries to click disabled button
     */
    nextStep() {
        const currentStep = this.state.currentStep + 1;
        this.setState({currentStep: currentStep});
    }

    prevStep() {
        const currentStep = this.state.currentStep - 1;
        this.setState({currentStep: currentStep});
    }

    render() {
        console.log('state', this.state);
        const { currentStep } = this.state;
        const steps = [{
            name: 'method',
            title: translations.step_content,
            content: <ContentEditor
                handleForm={this.handleUpdate}
                disableNav={this.disableNavigation}
                method={this.state.method}
                validity={this.state.valid}
                name='method'
            />,
            icon: 'form'
        }, {
            name: 'attachments',
            title: translations.step_attachments,
            content: <AttachmentEditor
                handleForm={this.handleUpdate}
                disableNav={this.disableNavigation}
                method={this.state.method}
                validity={this.state.valid}
                name='attachments'
            />,
            icon: 'book'
        }, {
            name: 'metadata',
            title: translations.step_metadata,
            content: <MetadataEditor
                handleForm={this.handleUpdate}
                method={this.state.method}
                valid={this.state.valid}
                name='metadata'
            />,
            icon: 'tags'
        }, {
            name: 'summary',
            title: translations.step_summary,
            content: <SummaryView method={this.state.method}/>,
            icon: 'eye'
        }];

        return (
            <div>
                <Row>
                    <Col span={24}>
                        <h2>{ translations.page_title }</h2>
                    </Col>
                </Row>
                <Row>
                    <Col span={16} offset={3}>
                        <Steps current={currentStep}>
                            {
                                steps.map(item =>
                                    <Step
                                        key={item.title}
                                        title={item.title}
                                        icon={<Icon type={item.icon} theme="outlined" />}
                                    />)
                            }
                        </Steps>
                    </Col>
                </Row>
                <Row>
                    <Col span={24}>
                        <Divider />
                    </Col>
                </Row>
                <Row>
                    <Col span={24}>
                        <Form layout="vertical">
                            <div className={`steps-content steps-content-${currentStep+1}`}>{steps[currentStep].content}</div>
                        </Form>
                    </Col>
                </Row>
                <Row>
                    <Col span={24}>
                        <div className="steps-action">
                            {
                                currentStep < steps.length - 1
                                && <Button
                                    style={{ float: 'right' }}
                                    type="primary"
                                    disabled={this.state.valid}
                                    onClick={() => this.nextStep()}>{translations.next}
                                </Button>
                            }
                            {
                                currentStep === steps.length - 1
                                && <Button
                                    style={{ float: 'right' }}
                                    type="primary"
                                    onClick={() => this.saveMethod()}>{translations.save}
                                </Button>
                            }
                            {
                                currentStep > 0
                                && <Button
                                    style={{ marginLeft: 8 }}
                                    onClick={() => this.prevStep()}>{translations.previous}
                                </Button>
                            }
                        </div>
                    </Col>
                </Row>
            </div>
        );
    }
}


/**
 * container for the method form
 * @type Form
 */
// export const MethodEditor = Form.create()(MethodEditor);

/*
 * Copyright 2016 balena.io
 * Modified 2026 for netcher
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import * as React from 'react';
import { Button, ProgressBar, Txt } from 'rendition';
import { default as styled } from 'styled-components';

import { fromFlashState } from '../../modules/progress-status';
import { StepButton, textButtonStyles } from '../../styled-components';
import { buttonFont, colors } from '../../theme';
import { StepDetails } from '../step-card/step-card';
import * as i18next from 'i18next';

const FlashProgressBar = styled(ProgressBar)`
	> div {
		width: 100%;
		height: 10px;
		color: white !important;
		text-shadow: none !important;
		transition-duration: 0s;

		> div {
			transition-duration: 0s;
		}
	}

	width: 100%;
	height: 10px;
	margin-bottom: 10px;
	border-radius: 14px;
	font-size: 16px;
	line-height: 48px;

	background: #00000080;
`;

interface ProgressButtonProps {
	type: 'decompressing' | 'flashing' | 'verifying';
	active: boolean;
	percentage: number;
	position: number;
	disabled: boolean;
	cancel: (type: string) => void;
	callback: () => void;
}

const CancelButton = styled(({ type, onClick, ...props }) => {
	const status = type === 'verifying' ? i18next.t('skip') : i18next.t('cancel');
	return (
		<Button plain onClick={() => onClick(status)} {...props}>
			{status}
		</Button>
	);
})`
	${textButtonStyles}

	&&&,
	&&&:hover,
	&&&:focus,
	&&&:active {
		width: 100%;
		height: auto;
		padding: 12px 8px;
		background: none;
		border: 1px solid ${colors.card.borderActive};
		border-radius: 10px;
		box-shadow: none;
	}

	&&&:enabled:hover {
		border-color: ${colors.warmWhite};
	}
`;

export class ProgressButton extends React.PureComponent<ProgressButtonProps> {
	public render() {
		const percentage = this.props.percentage;
		const { status, position } = fromFlashState({
			type: this.props.type,
			percentage,
			position: this.props.position,
		});
		const type = this.props.type || 'default';
		if (this.props.active) {
			return (
				<>
					<StepDetails>
						<Txt
							color={colors.accent.secondary}
							style={{
								fontFamily: buttonFont,
								fontSize: 48,
								fontWeight: 600,
								lineHeight: '56px',
								fontVariantNumeric: 'tabular-nums',
								margin: '40px 0 2px',
								minHeight: 56,
							}}
						>
							{position}
						</Txt>
						<Txt color={colors.foreground.subtle} mb={20}>
							{status}
						</Txt>
						<FlashProgressBar
							background={colors.accent.secondary}
							value={percentage}
						/>
						{this.props.children}
					</StepDetails>
					<CancelButton type={type} onClick={this.props.cancel} />
				</>
			);
		}
		return (
			<StepButton
				primary
				onClick={this.props.callback}
				disabled={this.props.disabled}
			>
				{i18next.t('flash.flashNow')}
			</StepButton>
		);
	}
}

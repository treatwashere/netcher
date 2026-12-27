/*
 * Copyright 2026 treatwashere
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

import CheckSvg from '@fortawesome/fontawesome-free/svgs/solid/check.svg';
import * as React from 'react';
import styled from 'styled-components';

import { buttonFont, colors } from '../../theme';

export type StepState = 'disabled' | 'active' | 'done';

const Card = styled.section<{ state: StepState; highlighted: boolean }>`
	position: relative;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	flex-shrink: 0;
	width: 232px;
	height: 358px;
	padding: 16px;
	border-radius: 18px;
	border: 1px solid
		${({ state, highlighted }) =>
			highlighted
				? colors.primary.background
				: state === 'active'
					? colors.card.borderActive
					: colors.card.border};
	background: ${({ state, highlighted }) =>
		highlighted || state === 'active'
			? colors.card.backgroundActive
			: colors.card.background};
	transition:
		background 160ms ease,
		border-color 160ms ease;
`;

const Header = styled.header<{ state: StepState }>`
	display: flex;
	align-items: center;
	font-family: ${buttonFont};
	font-size: 15px;
	font-weight: 600;
	color: ${({ state }) =>
		state === 'disabled' ? colors.foreground.subtlest : colors.warmWhite};
`;

const Badge = styled.span<{ state: StepState }>`
	display: flex;
	align-items: center;
	justify-content: center;
	box-sizing: border-box;
	width: 24px;
	height: 24px;
	margin-right: 10px;
	border-radius: 50%;
	font-size: 13px;
	border: 1px solid
		${({ state }) =>
			state === 'disabled' ? colors.card.borderActive : 'transparent'};
	color: ${({ state }) =>
		state === 'disabled'
			? colors.foreground.subtlest
			: colors.foreground.inverse};
	background: ${({ state }) =>
		state === 'done'
			? colors.accent.secondary
			: state === 'active'
				? colors.primary.background
				: 'transparent'};
`;

const Body = styled.div`
	display: flex;
	flex: 1;
	min-height: 0;
	flex-direction: column;
	align-items: center;
	justify-content: flex-end;
`;

export const IconTile = styled.div`
	display: flex;
	flex-shrink: 0;
	align-items: center;
	justify-content: center;
	width: 72px;
	height: 72px;
	margin: 16px auto;
	border-radius: 20px;
	background: ${colors.card.tile};
`;

/** Pushes what comes after it (usually the action) to the bottom of the card */
export const StepDetails = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 100%;
	margin-bottom: auto;
`;

interface StepCardProps extends React.HTMLAttributes<HTMLElement> {
	step: number;
	title: string;
	state: StepState;
	icon?: React.ReactNode;
	highlighted?: boolean;
}

export const StepCard = ({
	step,
	title,
	state,
	icon,
	highlighted = false,
	children,
	...props
}: StepCardProps) => (
	<Card state={state} highlighted={highlighted} {...props}>
		<Header state={state}>
			<Badge state={state}>
				{state === 'done' ? (
					<CheckSvg height="12px" fill="currentColor" />
				) : (
					step
				)}
			</Badge>
			{title}
		</Header>
		{icon && (
			<IconTile className={state === 'disabled' ? 'disabled' : ''}>
				{icon}
			</IconTile>
		)}
		<Body>{children}</Body>
	</Card>
);

use anchor_lang::prelude::*;

declare_id!("Morta1111111111111111111111111111111111111");

#[program]
pub mod mortal_layer {
    use super::*;

    pub fn submit_task(ctx: Context<SubmitTask>, score: u8) -> Result<()> {
        let task = &mut ctx.accounts.task;
        let user = &ctx.accounts.user;

        task.user = *user.key;
        task.score = score;
        task.timestamp = Clock::get()?.unix_timestamp;

        Ok(())
    }
}

#[account]
pub struct Task {
    pub user: Pubkey,
    pub score: u8,
    pub timestamp: i64,
}

#[derive(Accounts)]
pub struct SubmitTask<'info> {
    #[account(init, payer = user, space = 8 + 32 + 1 + 8)]
    pub task: Account<'info, Task>,

    #[account(mut)]
    pub user: Signer<'info>,

    pub system_program: Program<'info, System>,
}

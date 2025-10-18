import Block from "../models/Block.js";
import crypto from "crypto";
import Transaction from "../models/Transaction.js";

class BlockChain{
    public difficulty = 2;

    async getLatestBlock() {
        const blocks = await Block.find().sort({index:-1}).limit(1);
        return blocks[0];
    }

    calculateHash(index:number,timestamp:number, transactions: any[], previousHash:string, nonce:number) {
        const data = index + timestamp + JSON.stringify(transactions) + previousHash + nonce;
        return crypto.createHash('sha256').update(data).digest('hex');
    }

    async minePendingTransactions(minerAddress:string){
        const pending = await Transaction.find();

        const latestBlock = await this.getLatestBlock();
        const previousHash = latestBlock ? latestBlock.hash : "0";
        const index = latestBlock ? latestBlock.index + 1:0;

        // Reward transaction
        const rewardTx = new Transaction({senderAddress:'00',recipientAddress:minerAddress,amount:10});
        
    }
}
class Trie {
    root: { isEnd?: boolean; [propName: string]: any };
    isEnd: Boolean;
    constructor() {
        this.root = {};
        this.isEnd = false;
    }

    insert(word: string) {
        let node = this.root;
        for (let i = 0; i < word.length; i++) {
            if (!node[word[i]]) node[word[i]] = {};
            node = node[word[i]];
        }
        node.isEnd = true;
    }
}
